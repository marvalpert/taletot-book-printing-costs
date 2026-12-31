/* TaleTot: optional photos for the cover and the My Family page.
   A photo is only ever held in this page's memory. It is never uploaded, and it
   is never written to the My Books shelf, so it is gone when the page closes. */
"use strict";

var MAX_PEOPLE = 6, FACE_SIZE = 900;
var FACE_COLORS = ["#2f6fc0", "#c23a2e", "#2f7d4f", "#7a4fb8", "#b4620e", "#17727d"];
var coverPhoto = null;                  /* a square canvas, or null */
var people = [];                        /* { name, face } where face is a square canvas or null */
var LIVE = new WeakMap();               /* book page -> { url, faces }. Never saved. */

/* ---------- the photo editor ---------- */
var editor = { img: null, x: 0, y: 0, zoom: 1, turn: 0, done: null };
function askForPhoto(done) { editor.done = done; $("photoFile").value = ""; $("photoFile").click(); }
/* ---------- the camera ---------- */
var camera = { stream: null, facing: "user" };
function stopCamera() { if (camera.stream) camera.stream.getTracks().forEach(function (t) { t.stop(); }); camera.stream = null; $("cameraView").srcObject = null; }
function startCamera() {
  stopCamera(); $("cameraError").textContent = ""; $("cameraSnap").disabled = true;
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { noCamera(); return; }
  navigator.mediaDevices.getUserMedia({ video: { facingMode: camera.facing, width: { ideal: 1280 } }, audio: false }).then(function (s) {
    if (!$("cameraDialog").open) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
    camera.stream = s; $("cameraView").srcObject = s; $("cameraView").classList.toggle("mirror", camera.facing === "user");
    return $("cameraView").play().then(function () { $("cameraSnap").disabled = false; });
  }).catch(noCamera);
}
function noCamera() { $("cameraError").textContent = "We can't open the camera. Allow the camera for this page, or tap Cancel and choose a picture."; }
function takePhoto(done) { editor.done = done; $("cameraDialog").showModal(); startCamera(); }
$("cameraFlip").addEventListener("click", function () { camera.facing = camera.facing === "user" ? "environment" : "user"; startCamera(); });
$("cameraCancel").addEventListener("click", function () { $("cameraDialog").close(); });
$("cameraDialog").addEventListener("close", stopCamera);
$("cameraSnap").addEventListener("click", function () {
  var v = $("cameraView"), c = document.createElement("canvas"), ctx = c.getContext("2d");
  if (!v.videoWidth) return;
  c.width = v.videoWidth; c.height = v.videoHeight;
  if (camera.facing === "user") { ctx.translate(c.width, 0); ctx.scale(-1, 1); }
  ctx.drawImage(v, 0, 0);
  c.toBlob(function (b) { $("cameraDialog").close(); if (b) openPhoto(b); }, "image/jpeg", 0.92);
});
$("photoFile").addEventListener("change", function () { if (this.files && this.files[0]) openPhoto(this.files[0]); });
function openPhoto(f) {
  var url = URL.createObjectURL(f), img = new Image();
  editor.img = null; $("photoError").textContent = ""; $("photoDialog").classList.add("opening");
  $("photoHelp").textContent = "Opening your picture…";
  if (!$("photoDialog").open) $("photoDialog").showModal();
  drawEditor();
  function opened() { $("photoDialog").classList.remove("opening"); $("photoHelp").textContent = "Drag the photo to move it."; }
  img.onload = function () {
    URL.revokeObjectURL(url); opened();
    /* A smaller copy keeps phones fast. */
    var s = Math.min(1, 1800 / Math.max(img.width, img.height)), c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.width * s)); c.height = Math.max(1, Math.round(img.height * s));
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    editor.img = c; editor.x = editor.y = 0; editor.zoom = 1; editor.turn = 0;
    $("photoZoom").value = 1; $("photoTurn").value = 0; $("photoError").textContent = "";
    if (!$("photoDialog").open) $("photoDialog").showModal();
    drawEditor();
  };
  img.onerror = function () {
    URL.revokeObjectURL(url); opened();
    editor.img = null; $("photoError").textContent = "This photo did not open. Try a JPEG or PNG.";
    if (!$("photoDialog").open) $("photoDialog").showModal();
    drawEditor();
  };
  img.src = url;
}
/* x and y are parts of the frame, so the editor and the final copy match. */
function drawCrop(canvas) {
  var ctx = canvas.getContext("2d"), n = canvas.width, p = editor.img;
  ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, n, n);
  if (!p) return;
  var scale = n / Math.min(p.width, p.height) * editor.zoom;
  ctx.save();
  ctx.imageSmoothingQuality = "high";
  ctx.translate(n / 2 + editor.x * n, n / 2 + editor.y * n);
  ctx.rotate(editor.turn * Math.PI / 180);
  ctx.scale(scale, scale);
  ctx.drawImage(p, -p.width / 2, -p.height / 2);
  ctx.restore();
}
function drawEditor() { drawCrop($("photoCanvas")); $("photoDone").disabled = !editor.img; }
function movePhoto(dx, dy) {
  function hold(v) { return Math.max(-1.5, Math.min(1.5, v)); }
  editor.x = hold(editor.x + dx); editor.y = hold(editor.y + dy); drawEditor();
}
(function () {
  var c = $("photoCanvas"), last = null;
  c.addEventListener("pointerdown", function (e) { last = [e.clientX, e.clientY]; c.setPointerCapture(e.pointerId); });
  c.addEventListener("pointermove", function (e) {
    if (!last) return;
    var w = c.getBoundingClientRect().width;
    movePhoto((e.clientX - last[0]) / w, (e.clientY - last[1]) / w);
    last = [e.clientX, e.clientY];
  });
  ["pointerup", "pointercancel"].forEach(function (n) { c.addEventListener(n, function () { last = null; }); });
  c.addEventListener("keydown", function (e) {
    var step = { ArrowLeft: [-0.02, 0], ArrowRight: [0.02, 0], ArrowUp: [0, -0.02], ArrowDown: [0, 0.02] }[e.key];
    if (step) { e.preventDefault(); e.stopPropagation(); movePhoto(step[0], step[1]); }
  });
  $("photoZoom").addEventListener("input", function () { editor.zoom = +this.value; drawEditor(); });
  $("photoTurn").addEventListener("input", function () { editor.turn = +this.value; drawEditor(); });
  $("photoReplace").addEventListener("click", function () { askForPhoto(editor.done); });
  $("photoCancel").addEventListener("click", function () { $("photoDialog").close(); });
  $("photoDone").addEventListener("click", function () {
    var out = document.createElement("canvas");
    out.width = out.height = FACE_SIZE;
    drawCrop(out);
    $("photoDialog").close();
    if (editor.done) editor.done(out);
  });
  $("photoDialog").addEventListener("close", function () { editor.img = null; });
})();

/* ---------- drawing ---------- */
/* A round photo in a white ring. With no photo, the first letter of the name. */
function drawFace(ctx, face, name, i, cx, cy, r) {
  ctx.save();
  ctx.beginPath(); ctx.arc(cx, cy, r * 1.07, 0, 7); ctx.fillStyle = "#ffffff"; ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.clip();
  if (face) ctx.drawImage(face, cx - r, cy - r, 2 * r, 2 * r);
  else {
    ctx.fillStyle = FACE_COLORS[i % FACE_COLORS.length]; ctx.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "700 " + r * 1.05 + "px Vollkorn, Nunito, Arial, sans-serif";
    ctx.fillText((Array.from(name)[0] || "").toUpperCase(), cx, cy + r * 0.06);
  }
  ctx.restore();
}
/* The child's photo sits in the lower right corner of the cover picture. */
function drawCoverPhoto(ctx, face, x, y, side) { drawFace(ctx, face, "", 0, x + side * 0.755, y + side * 0.755, side * 0.2); }
/* Everyone on one page, in even rows. */
function drawFamily(ctx, names, faces, W, H, title) {
  var n = names.length, wide = W > H * 1.15, cols = wide ? (n <= 3 ? n : n === 4 ? 2 : 3) : (n === 1 ? 1 : 2), rows = Math.ceil(n / cols);
  var top = H * 0.2, cellW = W * 0.9 / cols, cellH = (H * 0.93 - top) / rows, r = Math.min(cellW * 0.42, cellH * 0.35);
  top += Math.max(0, (cellH - r * 2.9) / 2);
  drawBlocks(ctx, [{ text: title, bold: true, font: "Vollkorn", color: ACCENT }], { x: W * 0.06, y: H * 0.045, w: W * 0.88, h: H * 0.14 }, H * 0.1, H * 0.03, "center");
  names.forEach(function (name, i) {
    var row = Math.floor(i / cols), inRow = Math.min(cols, n - row * cols);
    var cx = W / 2 + (i % cols - (inRow - 1) / 2) * cellW, cy = top + row * cellH + r * 1.12;
    drawFace(ctx, faces[i], name, i, cx, cy, r);
    if (name) drawBlocks(ctx, [{ text: name, bold: true }], { x: cx - cellW * 0.47, y: cy + r * 1.12, w: cellW * 0.94, h: Math.min(r * 0.62, H * 0.965 - cy - r * 1.12) }, r * 0.42, r * 0.12, "center");
  });
}
function canvasUrl(canvas) {
  return new Promise(function (resolve) { canvas.toBlob(function (b) { resolve(b ? URL.createObjectURL(b) : ""); }, "image/jpeg", 0.9); });
}
function coverWithPhoto(file, face) {
  return loadImg(file).then(function (img) {
    var c = document.createElement("canvas"), ctx = c.getContext("2d");
    c.width = c.height = 1000;
    drawArt(ctx, img, 0, 0, 0, 1000, 1000);
    drawCoverPhoto(ctx, face, 0, 0, 1000);
    return canvasUrl(c);
  });
}
/* Makes the screen pictures for the pages that hold photos or names. */
function makeLivePages(pages, face, faces) {
  return Promise.all(pages.map(function (p) {
    if (p.cover && face) return coverWithPhoto(p.img, face).then(function (url) { LIVE.set(p, { url: url, faces: [face] }); });
    if (!p.people) return null;
    return loadFonts().then(function () {
      var c = document.createElement("canvas"), ctx = c.getContext("2d"), list = faces || [];
      c.width = c.height = 1000;
      ctx.fillStyle = PAGE_COLORS[1]; ctx.fillRect(0, 0, 1000, 1000);
      drawFamily(ctx, p.people, list, 1000, 1000, p.title);
      return canvasUrl(c).then(function (url) { LIVE.set(p, { url: url, faces: list }); });
    });
  }));
}
function liveUrl(p) { var l = LIVE.get(p); return l ? l.url : ""; }
function liveFaces(p) { var l = LIVE.get(p); return l ? l.faces : []; }

/* ---------- a photo on the cover ---------- */
function syncCoverPhoto() {
  $("addCoverPhoto").textContent = coverPhoto ? "Choose another" : "Choose a picture";
  $("addCoverPhoto").classList.toggle("secondary", !!coverPhoto);
  $("takeCoverPhoto").textContent = coverPhoto ? "Take another" : "Take a picture";
  $("coverThumb").hidden = !coverPhoto;
  $("photoNext").disabled = !coverPhoto;
  if (coverPhoto) { var t = $("coverThumb").getContext("2d"); t.clearRect(0, 0, 400, 400); drawFace(t, coverPhoto, "", 0, 200, 200, 184); }
}
function keepCover(c) { coverPhoto = c; syncCoverPhoto(); }
$("takeCoverPhoto").addEventListener("click", function () { takePhoto(keepCover); });
$("addCoverPhoto").addEventListener("click", function () { askForPhoto(function (c) { coverPhoto = c; syncCoverPhoto(); }); });

/* ---------- the painted family ---------- */
function syncFamily() {
  var animals = S.mode === "animals";
  S.family = familyChoice();
  $("castPicker").hidden = animals;
  $("animalFamily").hidden = !animals;
  $("step-family").querySelector(".step-sub").hidden = animals;
  if (!animals) renderCast();
  setPicture("familyLook", artKey("parents-hug", starKid(), S.family, ""));
  showPictures($("step-family"));
}
$("familyStructure").addEventListener("change", function () { syncFamily(); });

/* ---------- pick each person in the family ----------
   picks holds only what the parent changed. Until then the family is the Mom and
   Dad who match the child. */
var picks = {}, picking = null;
var ROLE_WORDS = { mom: "Mom", dad: "Dad", grandma: "Grandma", grandpa: "Grandpa", kid: "A brother or sister" };
var ROLE_MOST = { mom: 2, dad: 2, grandma: 1, grandpa: 1, kid: 3 };
function familyNow() {
  var k = kidById(S.look), first = { mom: [k.moms[0]], dad: [k.dads[0]] }, out = {};
  /* When the parent picked a background and the closest child is from another, the family starts with the background. */
  var groups = pickedRoots().map(function (r) { return r.group && r.group.id; }).filter(Boolean);
  var g = groups.indexOf(groupOf(ON_SHEET[S.look] || "")) < 0 && groups[0];
  if (g) first = { mom: ofGroup("mom", g).slice(0, 1), dad: ofGroup("dad", g).slice(0, 1) };
  ROLES.forEach(function (r) { out[r] = (picks[r] || first[r] || []).slice(); });
  out.kid = out.kid.filter(function (id) { return id !== ON_SHEET[S.look]; });
  /* The story about a grandparent who forgets always has that grandparent. */
  var elder = { e: "grandma", E: "grandpa" }[artExtra()];
  if (elder && !out[elder].length) out[elder] = [g && ofGroup(elder, g)[0] || k[elder]];
  return out;
}
function familyChoice() { return S.mode === "animals" ? $("familyStructure").value : familyKey(familyNow()); }
function facePic(id) { return '<img src="' + pic('assets/faces/' + id + '.webp') + '" width="128" height="128" loading="lazy" alt="" />'; }
function renderCast() {
  var now = familyNow(), html = "";
  ROLES.forEach(function (r) {
    now[r].forEach(function (id, i) {
      var word = i && r === "mom" ? "Mama" : i && r === "dad" ? "Papa" : ROLE_WORDS[r];
      html += '<button type="button" class="cast-tile" data-role="' + r + '" data-at="' + i + '" aria-label="' + word + ". Change or remove." + '"><span class="cast-face">' + facePic(id) + "</span><strong>" + word + "</strong><span>Change</span></button>";
    });
    if (now[r].length < ROLE_MOST[r]) {
      var add = now[r].length ? { mom: "Another mom", dad: "Another dad", kid: "Another one" }[r] : ROLE_WORDS[r];
      html += '<button type="button" class="cast-tile add" data-role="' + r + '" data-at="' + now[r].length + '" aria-label="Add: ' + add + '"><span class="cast-face" aria-hidden="true">+</span><strong>' + add + "</strong><span>Add</span></button>";
    }
  });
  $("castRow").innerHTML = html;
}
$("castRow").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (b) openCast(b.dataset.role, +b.dataset.at);
});
/* Every background as a word with a small face. A word with several children opens to show them. */
function openCast(role, at) {
  var now = familyNow(), mine = role === "all" ? "" : now[role][at];
  picking = { role: role, at: at };
  var taken = now.mom.concat(now.dad, now.grandma, now.grandpa, now.kid, [ON_SHEET[S.look]]);
  $("castTitle").textContent = role === "all" ? "Which family looks most like yours?" : role === "kid" ? "Who looks most like your child\u2019s brother or sister?" : "Who looks most like " + ROLE_WORDS[role] + "?";
  $("castNone").hidden = !mine;
  $("castError").classList.remove("show");
  $("castGrid").innerHTML = GROUPS.map(function (g) {
    if (role === "all") return '<button type="button" class="word-row pair" data-all="' + g.id + '">' + facePic(ofGroup("mom", g.id)[0]) + facePic(ofGroup("dad", g.id)[0]) + "<span>" + esc(g.word) + "</span></button>";
    var ids = ofGroup(role, g.id).filter(function (id) { return id === mine || taken.indexOf(id) < 0; });
    if (role === "kid" && ids.length) return '<button type="button" class="word-row" data-kids="' + ids.join(" ") + '" aria-pressed="' + (ids.indexOf(mine) >= 0) + '">' + facePic(ids[0]) + "<span>" + esc(g.word) + "</span></button>";
    return ids.map(function (id, i) { return '<button type="button" class="word-row" data-id="' + id + '" aria-pressed="' + (id === mine) + '">' + facePic(id) + "<span>" + esc(g.word) + (i ? " " + (i + 1) : "") + "</span></button>"; }).join("");
  }).join("");
  $("castDialog").showModal();
  $("castDialog").scrollTop = 0;
}
function ofGroup(role, group) { return PEOPLE[role].filter(function (id) { return groupOf(id) === group; }); }
/* Changes the people already in the family to this background. It adds nobody. */
function takeFamily(group) {
  var now = familyNow();
  ROLES.forEach(function (r) {
    var from = ofGroup(r, group).filter(function (id) { return id !== ON_SHEET[S.look]; });
    picks[r] = now[r].map(function (id, i) { return from[i] || id; });
  });
  $("castDialog").close();
  syncFamily();
}
$("wholeFamily").addEventListener("click", function () { openCast("all", 0); });
function finishCast(id) {
  var now = familyNow(), list = now[picking.role];
  if (id) list[picking.at] = id; else list.splice(picking.at, 1);
  if (!now.mom.length && !now.dad.length && !now.grandma.length && !now.grandpa.length) { $("castError").classList.add("show"); return; }
  picks[picking.role] = list;
  $("castDialog").close();
  syncFamily();
  var again = $("castRow").querySelector('[data-role="' + picking.role + '"]');
  if (again) again.focus({ preventScroll: true });
}
$("castGrid").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.all) takeFamily(b.dataset.all);
  else if (b.dataset.kids) showUnder(b, '<div class="cast-grid">' + b.dataset.kids.split(" ").map(function (id, i) { return '<button type="button" class="cast-pick" data-id="' + id + '" aria-label="' + esc(b.textContent) + " child " + (i + 1) + '">' + facePic(id) + "</button>"; }).join("") + "</div>");
  else finishCast(b.dataset.id);
});
$("castNone").addEventListener("click", function () { finishCast(""); });
$("castClose").addEventListener("click", function () { $("castDialog").close(); });

function renderPeople() {
  if (!people.length) people.push({ name: "", face: null });
  $("facesNext").textContent = familyList().length ? "Next" : "Skip";
  $("peopleRows").innerHTML = people.map(function (p, i) {
    return '<div class="person" data-i="' + i + '"><button type="button" class="person-face" aria-label="Add a photo for person ' + (i + 1) + '"><canvas width="160" height="160"></canvas><span>' + (p.face ? "Change" : "Photo") + '</span></button>'
      + '<input type="text" id="person' + i + '" maxlength="24" placeholder="Name, like Grandma Rose" aria-label="Name of person ' + (i + 1) + '" autocomplete="off" />'
      + '<button type="button" class="link-btn person-drop" aria-label="Remove person ' + (i + 1) + '">Remove</button></div>';
  }).join("");
  $("peopleRows").querySelectorAll(".person").forEach(function (row, i) {
    row.querySelector("input").value = people[i].name;
    drawPerson(i);
  });
  $("addPerson").hidden = people.length >= MAX_PEOPLE;
  $("addPerson").textContent = people.length ? "Add another person" : "Add a person";
}
function drawPerson(i) {
  var c = $("peopleRows").children[i].querySelector("canvas"), ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 160, 160);
  drawFace(ctx, people[i].face, people[i].name.trim() || "+", i, 80, 80, 73);
}
$("addPerson").addEventListener("click", function () { people.push({ name: "", face: null }); renderPeople(); $("person" + (people.length - 1)).focus(); });
$("peopleRows").addEventListener("input", function (e) {
  var i = +e.target.closest(".person").dataset.i;
  people[i].name = e.target.value; drawPerson(i);
  $("facesNext").textContent = familyList().length ? "Next" : "Skip";
});
$("peopleRows").addEventListener("click", function (e) {
  var row = e.target.closest(".person");
  if (!row) return;
  var person = people[+row.dataset.i];
  if (e.target.closest(".person-drop")) { people.splice(people.indexOf(person), 1); renderPeople(); }
  else if (e.target.closest(".person-face")) askForPhoto(function (c) { person.face = c; renderPeople(); });
});
/* Only people with a name or a photo go in the book. */
function familyList() { return S.childWay !== "photo" ? [] : people.filter(function (p) { return p.name.trim() || p.face; }); }

/* ---------- start ---------- */
/* The QR link always comes from BOOK_URL (the book site) — never
   from SITE_URL (the app site picked at the top of this script). */
$("qrLink").href = BOOK_URL;
if (location.protocol === "file:" && !window.pic) $("fileNote").hidden = false;
renderShelf();
refreshLimitUI();
startPage();
