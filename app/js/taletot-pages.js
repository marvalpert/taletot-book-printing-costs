/* TaleTot: draws finished book pages, and makes the PDF and the photo-book pictures.
   Everything happens in the parent's own browser. Nothing is uploaded. */
"use strict";

var PAGE_COLORS = ["#ffe9a8", "#cfeaf7", "#ffd9cf", "#d9efc9", "#e6dbf5"];
var INK = "#22304a", ACCENT = "#c8352b";
var FORMATS = {
  full:   { w: 8.5, h: 11, sheetW: 8.5, sheetH: 11, dpi: 200 },
  border: { w: 8,   h: 10, sheetW: 8.5, sheetH: 11, dpi: 200 },
  photo:  { w: 11,  h: 8,  sheetW: 11,  sheetH: 8,  dpi: 300 }
};

function loadImg(path) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = function () { reject(new Error("Picture did not load: " + path)); };
    img.src = path;
  });
}
function loadFonts() {
  if (!document.fonts) return Promise.resolve();
  return Promise.all(["700 40px Fredoka", "700 40px Nunito", "800 40px Nunito"].map(function (f) {
    return document.fonts.load(f).catch(function () { return null; });
  }));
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
      var font = (b.bold ? "800 " : "700 ") + px + "px " + (b.font || "Nunito") + ", Arial, sans-serif";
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
/* Fills a box with the picture. view 1 is a close-up, view 2 a mirrored close-up. */
function drawArt(ctx, img, view, x, y, w, h, radius) {
  var zoom = view ? CLOSE_UP : 1;
  var scale = Math.max(w / img.width, h / img.height) * zoom;
  var dw = img.width * scale, dh = img.height * scale;
  ctx.save();
  roundedPath(ctx, x, y, w, h, radius || 0); ctx.clip();
  var dx = x + (w - dw) / 2, dy = y + (h - dh) * (view ? 0.3 : 0.4);
  if (view === 2) { ctx.translate(2 * x + w, 0); ctx.scale(-1, 1); }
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

    if (page.cover) paintCover(ctx, page, img, W, H, m, u, wide);
    else if (page.blocks) paintGrownUps(ctx, page, img, qr, W, H, m, u, wide);
    else paintStory(ctx, page, img, W, H, m, u, wide);

    if (!page.cover) {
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
  var title = [{ text: page.title, bold: true, font: "Fredoka", color: ACCENT }];
  var rest = [{ text: page.byName, bold: true }, { text: page.text, scale: 0.62, gap: 0.35 }];
  if (wide) {
    var x = ax + side + 0.45 * u;
    drawBlocks(ctx, title.concat(rest.map(function (b) { b.scale = (b.scale || 1) * 0.62; return b; })),
      { x: x, y: m, w: W - m * 0.7 - x, h: H - 2 * m, anyBreak: true }, 0.56 * u, 0.2 * u, "center");
  } else {
    drawBlocks(ctx, title, { x: m, y: m, w: W - 2 * m, h: H * 0.27 - m - 0.25 * u }, 0.78 * u, 0.3 * u, "center");
    drawBlocks(ctx, rest, { x: m, y: ay + side + 0.25 * u, w: W - 2 * m, h: H - ay - side - 0.25 * u - m * 0.9 }, 0.36 * u, 0.16 * u, "center");
  }
}
function paintStory(ctx, page, img, W, H, m, u, wide) {
  var ratio = img.width / img.height, text = [{ text: page.text, bold: true }], box;
  if (!wide) {
    var artH = Math.min(W / ratio, H * 0.74);
    drawArt(ctx, img, page.view, 0, 0, W, artH);
    box = { x: m, y: artH + 0.28 * u, w: W - 2 * m, h: H - artH - 0.95 * u };
  } else if (ratio > 1.2) {
    var w = W - 2 * m, h = Math.min(w / ratio, H * 0.69);
    w = h * ratio;
    drawArt(ctx, img, page.view, (W - w) / 2, m * 0.8, w, h, 0.25 * u);
    box = { x: m, y: m * 0.8 + h + 0.15 * u, w: W - 2 * m, h: H - h - m * 0.8 - 0.7 * u };
  } else {
    var artW = H * 0.86;
    drawArt(ctx, img, page.view, 0, 0, artW, H);
    box = { x: artW + 0.3 * u, y: m, w: W - artW - 0.75 * u, h: H - 2.2 * m };
  }
  drawBlocks(ctx, text, box, 0.42 * u, 0.2 * u, "center");
}
function paintGrownUps(ctx, page, img, qr, W, H, m, u, wide) {
  var ratio = img.width / img.height, artH, artW, box;
  if (wide) {
    artW = W * 0.34; artH = Math.min(H - 2 * m, artW / Math.min(ratio, 0.95));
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
  var blocks = [{ text: page.title, bold: true, font: "Fredoka", color: ACCENT, scale: 1.7 }];
  page.blocks.forEach(function (b) {
    if (b[0]) blocks.push({ text: b[0], bold: true, gap: page.tight ? 0.35 : 0.6 });
    blocks.push({ text: b[1], gap: b[0] ? 0 : 0.6 });
  });
  drawBlocks(ctx, blocks, box, 0.29 * u, 0.13 * u, "left");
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
  /* Preview only: claude.ai pages save files through this. */
  claude.use("downloads").then(function (d) {
    if (!d) throw new Error("unavailable");
    return d.save({ filename: filename, data: blob });
  }).catch(function () { $("saveStatus").textContent = "The file was not saved. Downloads may not work in this preview."; });
}
function fileStem() {
  var n = S.name.normalize("NFD").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return "TaleTot-" + (n || "book");
}
function chosenSize() { return document.querySelector('input[name="pageSize"]:checked').value; }

/* Pages are made one at a time, so phones don't run out of memory. */
function eachPage(indexes, work) {
  var out = [];
  return indexes.reduce(function (chain, pageIndex, done) {
    return chain.then(function () {
      if (indexes.length > 1) $("saveStatus").textContent = "Making page " + (done + 1) + " of " + indexes.length + "…";
      return work(pageIndex).then(function (r) { out.push(r); });
    });
  }, Promise.resolve()).then(function () { return out; });
}
function runDownload(job) {
  var buttons = document.querySelectorAll("#printBox button");
  buttons.forEach(function (b) { b.disabled = true; });
  return job().then(function (message) { $("saveStatus").textContent = message; }).catch(function (e) {
    $("saveStatus").textContent = "That didn't work. " + e.message + " Please try once more, or try on a computer.";
  }).then(function () { buttons.forEach(function (b) { b.disabled = false; }); });
}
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
  runDownload(function () {
    return pdfOf(allPages(), chosenSize()).then(function (blob) {
      saveBlob(blob, fileStem() + ".pdf");
      return "Your book is saved as " + fileStem() + ".pdf. Look in your downloads.";
    });
  });
});
$("pdfPageBtn").addEventListener("click", function () {
  runDownload(function () {
    var i = parseInt($("onePage").value, 10);
    return pdfOf([i], chosenSize()).then(function (blob) {
      saveBlob(blob, fileStem() + "-page-" + (i + 1) + ".pdf");
      return "Page " + (i + 1) + " is saved. Look in your downloads.";
    });
  });
});
$("photoZipBtn").addEventListener("click", function () {
  runDownload(function () {
    return eachPage(allPages(), function (i) {
      return paintPage(bookPages[i], i, "photo").then(function (canvas) {
        return canvasBlob(canvas, 0.9).then(function (blob) { canvas.width = canvas.height = 0; return { name: "page-" + pad2(i + 1) + ".jpg", blob: blob }; });
      });
    }).then(makeZipBlob).then(function (blob) {
      saveBlob(blob, fileStem() + "-photo-book.zip");
      return "Your " + bookPages.length + " pictures are saved in one zip file. Open it, then add them to your photo book in number order.";
    });
  });
});

/* A sale price must never outlive the sale. */
document.querySelectorAll("[data-until]").forEach(function (el) {
  if (new Date() > new Date(el.dataset.until + "T23:59:59")) el.hidden = true;
});
