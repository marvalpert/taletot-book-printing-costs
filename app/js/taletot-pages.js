/* TaleTot: draws finished book pages, and makes the PDF and the photo-book pictures.
   Everything happens in the parent's own browser. Nothing is uploaded. */
"use strict";

var PAGE_COLORS = ["#f6f1e7", "#dfeaee", "#f3e2da", "#e4ecdd", "#e9e5ef"];
var INK = "#2a2a35", ACCENT = "#a3402c";
var FORMATS = {
  full:   { w: 8.5, h: 11, sheetW: 8.5, sheetH: 11, dpi: 200 },
  border: { w: 8,   h: 10, sheetW: 8.5, sheetH: 11, dpi: 200 },
  /* The Walmart 8 x 11 book, which is wider than it is tall. */
  photo:  { w: 11,  h: 8,  sheetW: 11,  sheetH: 8,  dpi: 300 }
};

function loadImg(path) {
  if (/^data:image\//.test(path) || readArt(String(path))) return artImg(path);
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = function () { reject(new Error("Picture did not load: " + path)); };
    img.src = pic(path);
  });
}
function loadFonts() {
  if (!document.fonts) return Promise.resolve();
  /* A slow font must never hold up a book. */
  return Promise.race([new Promise(function (done) { setTimeout(done, 5000); }), Promise.all(["700 40px Vollkorn", "700 40px Nunito", "800 40px Nunito"].map(function (f) {
    return document.fonts.load(f).catch(function () { return null; });
  }))]);
}

/* ---------- words ---------- */
/* Keep the last two words together, so no line holds one word alone. */
function keepLastTwo(text) { return text.replace(/\s+(\S+)\s*$/, "\u00a0$1"); }
function breakLines(ctx, text, maxWidth) {
  var lines = [], line = "";
  keepLastTwo(text).split(" ").forEach(function (word) {
    var test = line ? line + " " + word : word;
    if (line && ctx.measureText(test).width > maxWidth) { lines.push(line); line = word; } else line = test;
  });
  if (line) lines.push(line);
  return lines;
}
/* Same number of lines, but as even in length as possible. */
function balancedLines(ctx, text, maxWidth) {
  var target = breakLines(ctx, text, maxWidth).length, low = maxWidth * 0.4, high = maxWidth;
  for (var i = 0; i < 12; i++) {
    var mid = (low + high) / 2;
    var lines = breakLines(ctx, text, mid);
    var fits = lines.length === target && lines.every(function (l) { return ctx.measureText(l).width <= maxWidth; });
    if (fits) high = mid; else low = mid;
  }
  return breakLines(ctx, text, high);
}
/* Draws blocks of text at the largest size that fits the box.
   block: { text, bold, color, scale, gap, font } */
function drawBlocks(ctx, blocks, box, maxSize, minSize, align) {
  var size = maxSize, laid, total;
  function layout() {
    total = 0;
    laid = blocks.map(function (b, i) {
      var px = size * (b.scale || 1);
      var font = (b.bold && b.font !== "Vollkorn" ? "800 " : "700 ") + px + "px " + (b.font || "Nunito") + ", Arial, sans-serif";
      ctx.font = font;
      var lines = (align === "center" ? balancedLines : breakLines)(ctx, b.text, box.w);
      var gap = i ? size * (b.gap === undefined ? 0.6 : b.gap) : 0;
      total += gap + lines.length * px * 1.3;
      return { font: font, px: px, lines: lines, gap: gap, color: b.color || INK };
    });
  }
  /* Shrink until it fits, no word runs over the side, and (if there is
     room to shrink) no line holds a single word. */
  function tooBig() {
    return total > box.h || laid.some(function (b) {
      ctx.font = b.font;
      return b.lines.some(function (l) {
        return ctx.measureText(l).width > box.w || (!box.anyBreak && align === "center" && size > maxSize * 0.62 && b.lines.length > 1 && !/[\s\u00a0]/.test(l));
      });
    });
  }
  layout();
  while (tooBig() && size > minSize) { size *= 0.96; layout(); }
  var y = box.y + (box.top ? 0 : Math.max(0, (box.h - total) / 2));
  ctx.textAlign = align; ctx.textBaseline = "middle";
  laid.forEach(function (b) {
    y += b.gap; ctx.font = b.font; ctx.fillStyle = b.color;
    b.lines.forEach(function (line) {
      ctx.fillText(line, align === "center" ? box.x + box.w / 2 : box.x, y + b.px * 0.65);
      y += b.px * 1.3;
    });
  });
  return total <= box.h + 1;
}

/* ---------- pictures ---------- */
function roundedPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
/* Fills a box with the picture. view 1 is a close-up, 2 a mirrored close-up, 3 only mirrored. */
function drawArt(ctx, img, view, x, y, w, h, radius, closeUpTop, top) {
  var zoom = view === 1 || view === 2 ? CLOSE_UP : 1;
  var scale = Math.max(w / img.width, h / img.height) * zoom;
  var dw = img.width * scale, dh = img.height * scale;
  ctx.save();
  roundedPath(ctx, x, y, w, h, radius || 0); ctx.clip();
  var keep = img.focusOn, dx = x + (w - dw) * (keep ? keep.x : 0.5), dy = y + (h - dh) * (keep ? keep.y : view ? closeUpTop || 0.8 : top || 0.4);
  if (view >= 2) { ctx.translate(2 * x + w, 0); ctx.scale(-1, 1); }
  ctx.drawImage(img, dx, dy, dw, dh);
  ctx.restore();
}

/* ---------- one page ---------- */
function paintPage(page, index, formatName) {
  var f = FORMATS[formatName], u = f.dpi;
  return Promise.all([loadImg(page.img), page.qr ? loadImg(QR_FILE) : null, loadFonts()]).then(function (got) {
    var img = got[0], qr = got[1];
    var canvas = document.createElement("canvas");
    canvas.width = Math.round(f.sheetW * u); canvas.height = Math.round(f.sheetH * u);
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate((f.sheetW - f.w) / 2 * u, (f.sheetH - f.h) / 2 * u);
    var W = f.w * u, H = f.h * u, m = 0.55 * u, wide = W > H;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    ctx.fillStyle = PAGE_COLORS[index % PAGE_COLORS.length]; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = "high";

    if (page.people) drawFamily(ctx, page.people, liveFaces(page), W, H, page.title);
    else if (page.extra) paintExtra(ctx, page, img, W, H, m, u);
    else if (page.cover) paintCover(ctx, page, img, W, H, m, u, wide);
    else if (page.blocks) paintGrownUps(ctx, page, img, qr, W, H, m, u, wide);
    else paintStory(ctx, page, img, W, H, m, u, wide);

    if (!page.cover && page.extra !== "back") {
      ctx.font = "800 " + 0.17 * u + "px Nunito, Arial, sans-serif";
      ctx.fillStyle = INK; ctx.textAlign = "right"; ctx.textBaseline = "alphabetic";
      ctx.fillText(String(index + 1), W - 0.5 * u, H - 0.46 * u);
    }
    ctx.restore();
    return canvas;
  });
}
function paintCover(ctx, page, img, W, H, m, u, wide) {
  var side = wide ? H * 0.74 : Math.min(W - 2.2 * m, H * 0.55);
  var ax = wide ? m : (W - side) / 2, ay = wide ? H * 0.13 : H * 0.27;
  ctx.fillStyle = "#ffffff"; roundedPath(ctx, ax - 0.1 * u, ay - 0.1 * u, side + 0.2 * u, side + 0.2 * u, 0.42 * u); ctx.fill();
  drawArt(ctx, img, 0, ax, ay, side, side, 0.34 * u);
  if (liveFaces(page)[0]) drawCoverPhoto(ctx, liveFaces(page)[0], ax, ay, side);
  var title = [{ text: page.title, bold: true, font: "Vollkorn", color: ACCENT }];
  var rest = [{ text: page.byName, bold: true }, { text: page.text, scale: 0.62, gap: 0.35 }];
  if (wide) {
    var x = ax + side + 0.45 * u;
    drawBlocks(ctx, title.concat(rest.map(function (b) { b.scale = (b.scale || 1) * 0.62; return b; })),
      { x: x, y: m, w: W - m * 0.7 - x, h: H - 2 * m, anyBreak: true }, 0.72 * u, 0.2 * u, "center");
  } else {
    drawBlocks(ctx, title, { x: m, y: m, w: W - 2 * m, h: H * 0.27 - m - 0.25 * u }, 0.78 * u, 0.3 * u, "center");
    drawBlocks(ctx, rest, { x: m, y: ay + side + 0.25 * u, w: W - 2 * m, h: H - ay - side - 0.25 * u - m * 0.9 }, 0.36 * u, 0.16 * u, "center");
  }
}
/* The two pages that only the Walmart book has: the back cover, and a
   "belongs to" page with lines to write on. */
function paintExtra(ctx, page, img, W, H, m, u) {
  var side = H * 0.62, top = (H - side) / 2, x = m + side + 0.5 * u, w = W - m - x;
  ctx.fillStyle = "#ffffff"; roundedPath(ctx, m - 0.1 * u, top - 0.1 * u, side + 0.2 * u, side + 0.2 * u, 0.42 * u); ctx.fill();
  drawArt(ctx, page.face || img, 0, m, top, side, side, 0.34 * u);
  if (page.extra === "back") {
    drawBlocks(ctx, [{ text: page.text, bold: true },
      { text: "Make a free children's storybook for a child you love:", scale: 0.8, gap: 1 },
      { text: "caregiversinfo.com/kidsbook", bold: true, color: ACCENT, gap: 0.1, scale: 0.9 },
      { text: "TaleTot, by Marv Alpert", scale: 0.8, gap: 0.8 }], { x: x, y: m, w: w, h: H - 2 * m, anyBreak: true }, 0.4 * u, 0.16 * u, "center");
    return;
  }
  drawBlocks(ctx, [{ text: "This book belongs to", bold: true, scale: 0.55 }, { text: S.name, bold: true, font: "Vollkorn", color: ACCENT, gap: 0.2 }],
    { x: x, y: top, w: w, h: side * 0.5, anyBreak: true }, 0.85 * u, 0.3 * u, "center");
  ["With love from", "Date"].forEach(function (label, i) {
    var lineY = top + side * 0.72 + i * 0.85 * u;
    ctx.font = "800 " + 0.26 * u + "px Nunito, Arial, sans-serif"; ctx.fillStyle = INK;
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic"; ctx.fillText(label, x, lineY);
    var from = ctx.measureText(label).width + 0.15 * u;
    ctx.fillRect(x + from, lineY, w - from, 0.015 * u);
  });
}
function paintStory(ctx, page, img, W, H, m, u, wide) {
  var ratio = img.width / img.height, text = [{ text: page.text, bold: true, font: "Vollkorn" }], box;
  if (!wide) {
    var artH = ratio > 1.2 ? H * 0.64 : Math.min(W / ratio, H * 0.74);
    drawArt(ctx, img, page.view, 0, 0, W, artH);
    box = { x: m, y: artH + 0.28 * u, w: W - 2 * m, h: H - artH - 0.95 * u };
  } else if (ratio > 1.2) {
    /* A wide picture fills the whole page. The words sit in a band across the bottom. */
    var band = 2.05 * u;
    drawArt(ctx, img, page.view, 0, 0, W, H - band, 0, 0.8, 0.85);
    ctx.fillRect(0, H - band, W, band);
    box = { x: m * 1.6, y: H - band + 0.2 * u, w: W - 3.2 * m, h: band - 0.6 * u };
  } else {
    var artW = H * 0.8;
    drawArt(ctx, img, page.view, 0, 0, artW, H);
    box = { x: artW + 0.3 * u, y: m, w: W - artW - 0.75 * u, h: H - 2.2 * m };
  }
  drawBlocks(ctx, text, box, (wide ? 0.6 : 0.42) * u, 0.2 * u, "center");
}
function paintGrownUps(ctx, page, img, qr, W, H, m, u, wide) {
  var ratio = img.width / img.height, artH, artW, box;
  if (page.draw) {
    /* An empty frame to draw in takes the place of the picture. */
    artW = wide ? W * 0.46 : W - 2 * m; artH = wide ? H - 2 * m : H * 0.44;
    ctx.fillStyle = "#ffffff"; roundedPath(ctx, m, m, artW, artH, 0.25 * u); ctx.fill();
    ctx.lineWidth = 0.03 * u; ctx.strokeStyle = ACCENT; ctx.setLineDash([0.12 * u, 0.09 * u]); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = "800 " + 0.2 * u + "px Nunito, Arial, sans-serif"; ctx.fillStyle = INK; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("Draw your picture here", m + artW / 2, m + 0.32 * u);
    box = wide ? { x: m + artW + 0.4 * u, y: m, w: W - 2 * m - artW - 0.4 * u, h: H - 2.1 * m } : { x: m, y: m + artH + 0.25 * u, w: W - 2 * m, h: H - artH - 2 * m - 0.35 * u };
  } else if (wide) {
    artW = W * 0.25; artH = Math.min(H - 2 * m, artW / Math.min(ratio, 0.95));
    drawArt(ctx, img, page.view, m, m, artW, artH, 0.25 * u);
    box = { x: m + artW + 0.4 * u, y: m, w: W - 2 * m - artW - 0.4 * u, h: H - 2.1 * m };
  } else {
    artH = H * 0.33; artW = Math.min(artH * ratio, W - 2 * m);
    drawArt(ctx, img, page.view, (W - artW) / 2, m, artW, artH, 0.25 * u);
    box = { x: m, y: m + artH + 0.25 * u, w: W - 2 * m, h: H - artH - 2 * m - 0.35 * u };
  }
  if (qr) {
    var q = 1.35 * u, qx = W - m - q, qy = H - m - q - 0.3 * u;
    ctx.fillStyle = "#ffffff"; roundedPath(ctx, qx - 0.08 * u, qy - 0.08 * u, q + 0.16 * u, q + 0.16 * u, 0.1 * u); ctx.fill();
    ctx.drawImage(qr, qx, qy, q, q);
    ctx.textAlign = "right"; ctx.textBaseline = "middle"; ctx.fillStyle = INK;
    ctx.font = "800 " + 0.19 * u + "px Nunito, Arial, sans-serif"; ctx.fillText("Scan for Marv's caregiving book", qx - 0.25 * u, qy + q * 0.38);
    ctx.font = "800 " + 0.22 * u + "px Nunito, Arial, sans-serif"; ctx.fillStyle = ACCENT; ctx.fillText("caregiversinfo.com/book", qx - 0.25 * u, qy + q * 0.64);
    box.h = qy - box.y - 0.2 * u;
  }
  box.top = !wide;
  var blocks = [{ text: page.title, bold: true, font: "Vollkorn", color: ACCENT, scale: 1.7 }];
  page.blocks.forEach(function (b) {
    if (b[0]) blocks.push({ text: b[0], bold: true, gap: page.tight ? 0.35 : 0.6 });
    blocks.push({ text: b[1], gap: b[0] ? 0 : 0.6 });
  });
  drawBlocks(ctx, blocks, box, (wide ? 0.36 : 0.29) * u, 0.13 * u, "left");
}

/* ---------- files ---------- */
function canvasBlob(canvas, quality) {
  return new Promise(function (resolve, reject) {
    canvas.toBlob(function (b) { if (b) resolve(b); else reject(new Error("This device ran out of room for the picture.")); }, "image/jpeg", quality);
  });
}
/* A small PDF writer: one full-page JPEG per sheet of letter paper. */
function makePdf(pages) {
  var parts = [], length = 0, offsets = [], enc = new TextEncoder();
  function add(data) { var bytes = typeof data === "string" ? enc.encode(data) : data; parts.push(bytes); length += bytes.length; }
  function object(n, head, stream) {
    offsets[n] = length; add(n + " 0 obj\n" + head);
    if (stream) { add("\nstream\n"); add(stream); add("\nendstream"); }
    add("\nendobj\n");
  }
  add("%PDF-1.4\n");
  var kids = pages.map(function (p, i) { return 3 + i * 3 + " 0 R"; }).join(" ");
  object(1, "<< /Type /Catalog /Pages 2 0 R >>");
  object(2, "<< /Type /Pages /Count " + pages.length + " /Kids [" + kids + "] >>");
  pages.forEach(function (p, i) {
    var n = 3 + i * 3, draw = "q 612 0 0 792 0 0 cm /Im0 Do Q";
    object(n, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /Im0 " + (n + 2) + " 0 R >> >> /Contents " + (n + 1) + " 0 R >>");
    object(n + 1, "<< /Length " + draw.length + " >>", enc.encode(draw));
    object(n + 2, "<< /Type /XObject /Subtype /Image /Width " + p.w + " /Height " + p.h + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + p.jpeg.length + " >>", p.jpeg);
  });
  var start = length, count = offsets.length;
  add("xref\n0 " + count + "\n0000000000 65535 f \n");
  for (var n = 1; n < count; n++) add(("000000000" + offsets[n]).slice(-10) + " 00000 n \n");
  add("trailer\n<< /Size " + count + " /Root 1 0 R >>\nstartxref\n" + start + "\n%%EOF\n");
  return new Blob(parts, { type: "application/pdf" });
}
function saveBlob(blob, filename) {
  var url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
}
function fileStem() {
  var n = S.name.normalize("NFD").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return "TaleTot-" + (n || "book");
}
function chosenSize() { return document.querySelector('input[name="pageSize"]:checked').value; }

/* Pages are made one at a time, so phones don't run out of memory. */
function eachPage(indexes, work, pageOf) {
  var out = [];
  return indexes.reduce(function (chain, pageIndex, done) {
    return chain.then(function () {
      var page = pageOf ? pageOf(pageIndex) : bookPages[pageIndex];
      $("waitWords").textContent = indexes.length > 1 ? (pageOf ? "Picture " : "Page ") + (done + 1) + " of " + indexes.length + "…" : "Getting your page ready…";
      $("waitFill").style.width = Math.round(done / indexes.length * 100) + "%";
      if (liveUrl(page)) waitPicture($("waitArt"), liveUrl(page));
      else if (page.img) artImg(page.img).then(function (img) { waitPicture($("waitArt"), img.src); }, function () {});
      return work(pageIndex).then(function (r) { out.push(r); });
    });
  }, Promise.resolve()).then(function () { $("waitFill").style.width = "100%"; $("waitWords").textContent = "Putting it all together…"; return out; });
}
/* A box with the page being made, and words, so nobody wonders if it is working. */
function runDownload(title, job) {
  var box = $("waitBox");
  $("waitTitle").textContent = title; $("waitWords").textContent = "Getting ready…"; $("waitFill").style.width = "0%";
  $("waitArt").innerHTML = ""; $("waitArt").classList.add("waiting"); $("waitDone").hidden = true;
  if (!box.open) box.showModal();
  function finish(heading, message) {
    $("waitTitle").textContent = heading; $("waitWords").textContent = message; $("saveStatus").textContent = message;
    $("waitDone").hidden = false; $("waitDone").focus();
  }
  var buttons = document.querySelectorAll("#printBox button");
  buttons.forEach(function (b) { b.disabled = true; });
  return new Promise(function (r) { setTimeout(r, 60); }).then(job).then(function (message) { finish("All done!", message); }).catch(function (e) {
    finish("That didn't work", e.message + " Please try once more, or try on a computer.");
  }).then(function () { buttons.forEach(function (b) { b.disabled = false; }); });
}
$("waitDone").addEventListener("click", function () { $("waitBox").close(); });
$("waitBox").addEventListener("cancel", function (e) { if ($("waitDone").hidden) e.preventDefault(); });
function pdfOf(indexes, size) {
  return eachPage(indexes, function (i) {
    return paintPage(bookPages[i], i, size).then(function (canvas) {
      var w = canvas.width, h = canvas.height;
      return canvasBlob(canvas, 0.9).then(blobToU8).then(function (jpeg) { canvas.width = canvas.height = 0; return { w: w, h: h, jpeg: jpeg }; });
    });
  }).then(makePdf);
}
function allPages() { return bookPages.map(function (p, i) { return i; }); }

$("pdfBookBtn").addEventListener("click", function () {
  runDownload("Making your book to print", function () {
    return pdfOf(allPages(), chosenSize()).then(function (blob) {
      saveBlob(blob, fileStem() + ".pdf");
      return "Your book is saved as " + fileStem() + ".pdf. Look in your downloads.";
    });
  });
});
$("pdfPageBtn").addEventListener("click", function () {
  runDownload("Making your page", function () {
    var i = parseInt($("onePage").value, 10);
    return pdfOf([i], chosenSize()).then(function (blob) {
      saveBlob(blob, fileStem() + "-page-" + (i + 1) + ".pdf");
      return "Page " + (i + 1) + " is saved. Look in your downloads.";
    });
  });
});
/* Walmart's 20-page book has 22 places. Its "Autofill By Name" fills the 20
   inside pages in order and leaves the cover empty, so the two cover pictures
   come last and the parent places those by hand. */
function walmartPages() {
  var set = [{ name: "page", number: 0, page: { extra: "belongs", img: bookPages[0].img, face: liveFaces(bookPages[0])[0] } }];
  var story = bookPages.filter(function (p) { return !p.blocks && !p.people; });
  bookPages.slice(1).forEach(function (p, i) { set.push({ name: "page", number: i + 1, page: p }); });
  set.push({ name: "BACK-COVER", number: 0, page: { extra: "back", img: story[story.length - 1].img, text: $("noteLesson").textContent } });
  set.push({ name: "FRONT-COVER", number: 0, page: bookPages[0] });
  return set;
}
$("photoZipBtn").addEventListener("click", function () {
  runDownload("Making your Walmart pictures", function () {
    var set = walmartPages();
    return eachPage(set.map(function (p, i) { return i; }), function (i) {
      return paintPage(set[i].page, set[i].number, "photo").then(function (canvas) {
        return canvasBlob(canvas, 0.85).then(function (blob) { canvas.width = canvas.height = 0; return { name: pad2(i + 1) + "-" + set[i].name + ".jpg", blob: blob }; });
      });
    }, function (i) { return set[i].page; }).then(makeZipBlob).then(function (blob) {
      saveBlob(blob, fileStem() + "-Walmart-pictures.zip");
      return "Your 22 pictures are saved in one zip file. Open it, then follow the Walmart steps above.";
    });
  });
});
