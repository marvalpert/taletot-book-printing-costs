/* TaleTot: the questions, the bookshelf and the reader */
"use strict";

/* ================= STATE ================= */
var S = {
  name: "", age: "preschool", gender: "girl",
  culture: "general", religion: "none",
  family: "mom-dad", parentNames: "", siblings: "",
  mode: "likeness", animal: "bunny",
  skin: "medium", hairStyle: "longwavy", hairColor: "black",
  eyes: "brown", face: "round",
  details: [], glassesType: "none", eyeShape: "round", brows: "straight",
  nose: "button", mouth: "bigsmile", teeth: "none",
  hairExtra: "none", body: "average", outfit: "everyday",
  whoElse: [], pet: "",
  freckles: false, glasses: false, hearingAid: false,
  likenessTouched: false, outfitTouched: false
};
function $(id) { return document.getElementById(id); }
function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return list[0]; }
function familyLabel() {
  if (S.parentNames.trim()) return S.parentNames.trim();
  switch (S.family) {
    case "single-mom": return "Mom";
    case "single-dad": return "Dad";
    case "two-moms": return "Mom and Mama";
    case "two-dads": return "Dad and Papa";
    case "grandparent": return "Grandma";
    default: return "Mom and Dad";
  }
}

/* ================= SETTINGS =================
   PROMO_CODE is readable by anyone who opens this file. It is a
   courtesy limit, not security. */
var CONFIG = {
  DAILY_LIMIT: 1,
  EXTRA_BOOK_EMAIL: "marvalpert@gmail.com",
  PROMO_CODE: "ONEMORE",
  PROMO_EXTRA_BOOKS: 1
};

/* ================= BOOK STORAGE (save / load) =================
   Today, each person's books are stored in their OWN browser
   (localStorage), so their shelf shows only their books and they can
   come back and reopen them on this device.
   BACKEND HOOK: when the site gets a back end, saveCurrentBook() and
   loadShelf() below are the two spots to change — have them send and
   fetch the same book records at CONFIG.SITE_URL instead of using
   localStorage. The shelf, the reader, and everything else stay as-is.
   If a browser blocks localStorage, an in-memory copy keeps the page
   working for that visit. */
var memStore = {};
function storeGet(key) {
  try {
    var v = window.localStorage.getItem(key);
    if (v !== null) return v;
  } catch (e) { /* storage blocked — use the in-memory copy */ }
  return Object.prototype.hasOwnProperty.call(memStore, key) ? memStore[key] : null;
}
function storeSet(key, val) {
  memStore[key] = val;
  try { window.localStorage.setItem(key, val); } catch (e) { /* in-memory copy already kept */ }
}
var SHELF_KEY = "gembook.shelf.v1";
var LIMIT_KEY = "gembook.daily.v1";

/* BACKEND HOOK (load): returns this person's saved books, newest first. */
function loadShelf() {
  try {
    var books = JSON.parse(storeGet(SHELF_KEY) || "[]");
    return Array.isArray(books) ? books : [];
  } catch (e) { return []; }
}
function writeShelf(books) { storeSet(SHELF_KEY, JSON.stringify(books)); }

/* BACKEND HOOK (save): stores the book that was just made, so it appears
   on the person's My Books shelf when they come back. */
function saveCurrentBook() {
  var books = loadShelf();
  books.unshift({
    id: "b" + Date.now(),
    made: Date.now(),
    name: S.name,
    title: bookPages[0] ? bookPages[0].title : "My TaleTot",
    pages: bookPages,
    sizeVersion: 2,
    note: {
      lesson: $("noteLesson").textContent,
      deal: $("noteDeal").textContent,
      talk: $("noteTalk").textContent,
      practice: $("notePractice").textContent
    }
  });
  writeShelf(books);
}
function openBook(id) {
  var rec = null;
  loadShelf().forEach(function (b) { if (b.id === id) rec = b; });
  if (!rec || !rec.pages) return;
  /* Books made before December 2026 used a different page plan. */
  bookPages = rec.pages.map(function (p) { if (!p.blocks && !p.byName) p.byName = p.cover ? "A TaleTot made for " + rec.name : ""; return p; });
  S.name = rec.name || S.name;
  if (rec.note) {
    $("noteLesson").textContent = rec.note.lesson || "";
    $("noteDeal").textContent = rec.note.deal || "";
    $("noteTalk").textContent = rec.note.talk || "";
    $("notePractice").textContent = rec.note.practice || "";
  }
  currentPage = 1;
  buildOverview();
  showScreen("readerScreen");
  renderPage();
  $("saveStatus").textContent = "Opened from your My Books shelf — this book stays saved on this device, so you can come back to it any time.";
}
function removeBook(id) {
  writeShelf(loadShelf().filter(function (b) { return b.id !== id; }));
  renderShelf();
}
function renderShelf() {
  var books = loadShelf();
  var box = $("shelfBox");
  if (!books.length) { box.style.display = "none"; return; }
  box.style.display = "";
  var grid = $("shelfGrid");
  grid.innerHTML = "";
  books.forEach(function (b) {
    var card = document.createElement("div");
    card.className = "shelf-card";
    var dateStr = new Date(b.made).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    card.innerHTML = '<img src="' + (b.pages && b.pages[0] ? b.pages[0].img : "") + '" alt="" />'
      + '<div class="sc-body"><span class="sc-title"></span>'
      + '<span class="sc-meta">For ' + esc(b.name || "") + " · " + dateStr + "</span></div>"
      + '<div class="sc-actions"><button type="button" class="btn teal sc-open">Open</button>'
      + '<button type="button" class="btn secondary sc-remove">Remove</button></div>';
    card.querySelector(".sc-title").textContent = b.title || "My TaleTot";
    card.querySelector(".sc-open").addEventListener("click", function () { openBook(b.id); });
    card.querySelector(".sc-remove").addEventListener("click", function () { removeBook(b.id); });
    grid.appendChild(card);
  });
}

/* ================= DAILY LIMIT & ONE-MORE CODE =================
   One book per person per day, period (CONFIG.DAILY_LIMIT). To make
   ONE more today, the person emails Marv at CONFIG.EXTRA_BOOK_EMAIL
   to ask; Marv emails back CONFIG.PROMO_CODE, and entering it unlocks
   exactly CONFIG.PROMO_EXTRA_BOOKS (1) more book that day. A review
   is never required and never unlocks anything. The count lives with
   the books in the person's browser for now — same back-end note as
   BOOK STORAGE above. */
function todayKey() {
  var d = new Date();
  return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
}
function loadDaily() {
  var rec = null;
  try { rec = JSON.parse(storeGet(LIMIT_KEY) || "null"); } catch (e) { rec = null; }
  if (!rec || rec.date !== todayKey()) rec = { date: todayKey(), count: 0, promo: false };
  return rec;
}
function saveDaily(rec) { storeSet(LIMIT_KEY, JSON.stringify(rec)); }
function booksLeftToday() {
  var rec = loadDaily();
  var cap = CONFIG.DAILY_LIMIT + (rec.promo ? CONFIG.PROMO_EXTRA_BOOKS : 0);
  return Math.max(0, cap - rec.count);
}
function refreshLimitUI() {
  var rec = loadDaily();
  var el = $("limitStatus");
  if (!el) return;
  var cap = CONFIG.DAILY_LIMIT + (rec.promo ? CONFIG.PROMO_EXTRA_BOOKS : 0);
  if (rec.promo && rec.count >= cap) {
    el.textContent = "You've made your book for today, plus your one extra — that's it for today. Come back tomorrow for another.";
  } else if (rec.promo) {
    el.textContent = "Your code from Marv is on — you've unlocked one more book for today. You've made " + rec.count + " so far today, so one more is yours to make.";
  } else if (rec.count >= CONFIG.DAILY_LIMIT) {
    el.textContent = "You've made your free book for today — that's the one-a-day limit. Want one more today? Email Marv at " + CONFIG.EXTRA_BOOK_EMAIL + " to ask, and he'll send you a code for one more. Or come back tomorrow.";
  } else {
    el.textContent = "One free book a day. Want one more today? Email Marv at " + CONFIG.EXTRA_BOOK_EMAIL + " to ask for a code — it unlocks one more book today.";
  }
}
$("promoApplyBtn").addEventListener("click", function () {
  var code = $("promoInput").value.trim().toUpperCase();
  var msg = $("promoMsg");
  if (code && code === CONFIG.PROMO_CODE.toUpperCase()) {
    var rec = loadDaily();
    if (rec.promo) {
      msg.textContent = "That code is already on for today — it unlocks one extra book, and you've got it. Tap Make My Book above to make it.";
      msg.className = "promo-msg ok";
      refreshLimitUI();
      return;
    }
    rec.promo = true;
    saveDaily(rec);
    if (booksLeftToday() > 0) {
      msg.textContent = "Code applied! You've unlocked one more book for today — tap Make My Book above to make it.";
    } else {
      msg.textContent = "Code applied — but you've already made your extra book for today. Come back tomorrow for another.";
    }
    msg.className = "promo-msg ok";
    refreshLimitUI();
  } else {
    msg.textContent = "That code doesn't match — check the spelling and try again. Need a code? Email Marv at " + CONFIG.EXTRA_BOOK_EMAIL + " to ask for one.";
    msg.className = "promo-msg err";
  }
});
$("gotoReviewBtn").addEventListener("click", function () {
  var books = loadShelf();
  if (books.length && books[0].id) {
    openBook(books[0].id);
    setTimeout(function () {
      var rb = $("reviewBox");
      if (rb) rb.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  } else {
    var msg = $("promoMsg");
    msg.textContent = "Make your book first — the review box is waiting at the end of it, just below the book.";
    msg.className = "promo-msg";
    $("promoBox").scrollIntoView({ behavior: "smooth", block: "center" });
  }
});

/* ================= BOOK BUILDING ================= */
var bookPages = [];
var currentPage = 1;
/* BOOK_URL is the BOOK site — where Marv's caregiving book lives.
   It is deliberately NOT the app site: the QR code and its link
   always point here, whichever site SITE_URL was picked for the
   app itself. Do not “fix” this to match SITE_URL. */
var BOOK_URL = "https://caregiversinfo.com/book";
var QR_FILE = "data:image/png;base64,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";
function elderName() { return $("elderName").value.trim() || "Grandma"; }
function fillText(t) {
  if (familyIsPlural()) {
    t = t.replace(/\{family\} ([a-z]+)/g, function (all, verb) { return "{family} " + (PLURAL_VERBS[verb] || verb); });
  }
  return t.replace(/\{name\}/g, function () { return S.name; }).replace(/\{family\}/g, familyLabel).replace(/\{elder\}/g, elderName);
}
function buildBook() {
  var custom = $("customStoryIdea").value.trim();
  var topicKey = $("storyTopic").value;
  var story, title;
  if (custom) {
    title = custom.charAt(0).toUpperCase() + custom.slice(1);
    story = { beats: customBeats(custom), note: CUSTOM_NOTE };
    topicKey = "custom";
  } else {
    story = STORIES[topicKey];
    title = story.title;
  }
  /* Toddlers get one short line on each page. */
  if ($("childAge").value === "toddler") story = { beats: custom ? toddlerCustomBeats(custom) : TODDLER[topicKey], note: story.note };
  bookPages = [];
  startPicking(story.beats.map(function (b, i) { return pageImgKey(topicKey, i); }));
  function pick(key) { return S.mode === "animals" ? pickAnimalImg(KEY_CATEGORY[key.replace("!", "")] || "play") : pickKidImg(key); }
  function addPage(page, picture) { page.img = picture.img; page.view = picture.view; bookPages.push(page); }

  title = fillText(title);
  var note = {};
  Object.keys(story.note).forEach(function (k) { note[k] = fillText(story.note[k]); });

  var cast = (S.whoElse || []).map(function (id) { return byId(WHO_ELSE, id).name; });
  if ((S.pet || "").trim()) cast.push(S.pet.trim());
  var coverLine = S.siblings.trim() ? "With love for " + S.siblings.trim() + ", too." : "";
  var country = $("homeCountry").value;
  if (country && country !== "your home country") coverLine += (coverLine ? " " : "") + "With family roots in " + country + ".";
  if (cast.length) coverLine += (coverLine ? " " : "") + "Also starring " + cast.join(", ") + ".";
  addPage({ title: title, cover: true, byName: "A TaleTot made for " + S.name, text: coverLine ? coverLine + " By Marv Alpert." : "By Marv Alpert" },
    S.mode === "animals" ? pickAnimalImg("play") : { img: matchPortrait().file, view: 0 });

  story.beats.forEach(function (text, i) {
    addPage({ title: title, text: fillText(text) }, pick(pageImgKey(topicKey, i)));
  });
  addPage({ title: "For Grown-Ups: Talking About It", blocks: [["The lesson.", note.lesson], ["Talk about it.", note.talk], ["Practice together.", note.practice]] }, pick("listening"));
  addPage({ title: "For Grown-Ups: At Home", blocks: [["", note.deal]].concat(country ? [["Share your roots.", "Teach " + S.name + " a song, a food or a word from " + country + "."]] : []) }, pick("dance-clean"));
  addPage({ title: "Eight Ideas That Help", tight: true, blocks: PRINCIPLES_SHORT }, pick("read-chair"));
  addPage({ title: "Made With Love by Marv", qr: true, blocks: [
    ["", "Marv Alpert taught 4th grade and studied to be a school psychologist. He made TaleTot as a free gift to families."],
    ["Know someone caring for a person with memory loss?", "Marv's book, “Alzheimer's Caregiving With Love, Laughter, and a Plan,” was written with Bruce Howell for them."],
    ["Thank you to the aides.", "Many came from Africa and Haiti, and they cared for our family with love."],
    ["Pass it on.", "If this book helped, please tell another family: caregiversinfo.com/kidsbook"]
  ] }, { img: sceneFile("author"), view: 0 });

  $("noteLesson").textContent = note.lesson;
  $("noteDeal").textContent = note.deal;
  $("noteTalk").textContent = note.talk;
  $("notePractice").textContent = note.practice;
}

/* ================= WIZARD ================= */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(function (s) { s.classList.remove("active"); });
  $(id).classList.add("active");
  window.scrollTo(0, 0);
}
function gotoStep(n) {
  document.querySelectorAll(".wizard-step").forEach(function (s) { s.classList.remove("active"); });
  $("step" + n).classList.add("active");
  var segs = $("stepsBar").children;
  for (var i = 0; i < segs.length; i++) {
    segs[i].className = "seg" + (i < n - 1 ? " done" : (i === n - 1 ? " now" : ""));
  }
  if (n === 4) { readStep1(); readStep2(); readStep3(); if (!S.likenessTouched) { applyCultureDefaults(); } buildHairStylePills(); syncLikenessUI(); renderPreview(); }
  window.scrollTo(0, 0);
}
function readStep1() {
  S.name = $("childName").value.trim();
  S.age = $("childAge").value;
  S.gender = $("childGender").value;
}
function readStep2() {
  S.culture = $("culturalBackground").value;
  S.religion = $("religiousRespect").value;
}
function readStep3() {
  S.family = $("familyStructure").value;
  S.parentNames = $("parentNames").value;
  S.siblings = $("siblingDetails").value;
}
function applyCultureDefaults() {
  var d = CULTURE_DEFAULTS[S.culture] || CULTURE_DEFAULTS.general;
  S.skin = d.skin; S.hairColor = d.hairColor; S.eyes = d.eyes;
  var styles = hairStylesFor(S.gender);
  var want = d.hairStyle;
  var found = false;
  styles.forEach(function (s) { if (s.id === want) found = true; });
  if (!found) {
    /* The culture's usual style isn't on this boy/girl list — land on
       the closest one by what the portrait would show. */
    var wantPortrait = portraitHairStyle(want);
    styles.forEach(function (s) { if (!found && portraitHairStyle(s.id) === wantPortrait) { want = s.id; found = true; } });
    if (!found) want = styles[0].id;
  }
  S.hairStyle = want;
}
function buildSwatches(rowId, list, key) {
  var row = $(rowId);
  row.innerHTML = "";
  list.forEach(function (item) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "swatch";
    b.style.background = item.color;
    b.setAttribute("aria-label", item.name);
    b.setAttribute("aria-pressed", S[key] === item.id ? "true" : "false");
    b.dataset.value = item.id;
    b.addEventListener("click", function () {
      S[key] = item.id; S.likenessTouched = true;
      syncLikenessUI(); renderPreview();
    });
    row.appendChild(b);
  });
}
function buildPills(rowId, list, key) {
  var row = $(rowId);
  row.innerHTML = "";
  list.forEach(function (item) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pill";
    b.textContent = item.name;
    b.dataset.value = item.id;
    b.setAttribute("aria-pressed", S[key] === item.id ? "true" : "false");
    b.addEventListener("click", function () {
      S[key] = item.id; S.likenessTouched = true;
      if (key === "outfit") S.outfitTouched = true;
      syncLikenessUI(); renderPreview();
    });
    row.appendChild(b);
  });
}
/* Hair style pills are rebuilt whenever boy/girl changes, because
   the boy list (8) and the girl list (10) are different. If the
   current style isn't on the new list, the first style is picked —
   faces stay the same, only the style list swaps. */
function buildHairStylePills() {
  var styles = hairStylesFor(S.gender);
  var found = false;
  styles.forEach(function (s) { if (s.id === S.hairStyle) found = true; });
  if (!found) S.hairStyle = styles[0].id;
  buildPills("hairStyleRow", styles, "hairStyle");
}
/* Multi-pick rows (cheeks/details, who else): tapping toggles one
   choice on or off. In the details row, “No freckles” clears the
   freckle picks, and picking a freckle level clears the other one. */
function buildMultiPills(rowId, list, key) {
  var row = $(rowId);
  row.innerHTML = "";
  list.forEach(function (item) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "pill";
    b.textContent = item.name;
    b.dataset.value = item.id;
    b.setAttribute("aria-pressed", S[key].indexOf(item.id) >= 0 ? "true" : "false");
    b.addEventListener("click", function () {
      var arr = S[key].slice();
      var i = arr.indexOf(item.id);
      if (key === "details") {
        if (item.id === "none") {
          arr = arr.filter(function (x) { return x !== "freckles-light" && x !== "freckles-lots" && x !== "none"; });
        } else {
          if (item.id === "freckles-light") arr = arr.filter(function (x) { return x !== "freckles-lots"; });
          if (item.id === "freckles-lots") arr = arr.filter(function (x) { return x !== "freckles-light"; });
          var j = arr.indexOf(item.id);
          if (j >= 0) arr.splice(j, 1); else arr.push(item.id);
        }
        S[key] = arr;
        S.freckles = arr.indexOf("freckles-light") >= 0 || arr.indexOf("freckles-lots") >= 0;
        S.likenessTouched = true;
        syncLikenessUI(); renderPreview();
        return;
      }
      if (i >= 0) arr.splice(i, 1); else arr.push(item.id);
      S[key] = arr;
      S.likenessTouched = true;
      syncLikenessUI(); renderPreview();
    });
    row.appendChild(b);
  });
}
function syncMultiRow(rowId, arr) {
  var kids = $(rowId).children;
  for (var i = 0; i < kids.length; i++) {
    var v = kids[i].dataset.value;
    var on = arr.indexOf(v) >= 0;
    if (rowId === "detailsRow" && v === "none") on = arr.indexOf("freckles-light") < 0 && arr.indexOf("freckles-lots") < 0;
    kids[i].setAttribute("aria-pressed", on ? "true" : "false");
  }
}
function syncRow(rowId, value) {
  var kids = $(rowId).children;
  for (var i = 0; i < kids.length; i++) kids[i].setAttribute("aria-pressed", kids[i].dataset.value === value ? "true" : "false");
}
function syncLikenessUI() {
  syncRow("skinRow", S.skin); syncRow("hairColorRow", S.hairColor); syncRow("eyeRow", S.eyes);
  syncRow("hairStyleRow", S.hairStyle); syncRow("faceRow", S.face); syncRow("animalRow", S.animal);
  syncRow("hairExtraRow", S.hairExtra); syncRow("eyeShapeRow", S.eyeShape); syncRow("browsRow", S.brows);
  syncRow("glassesRow", S.glassesType); syncRow("noseRow", S.nose); syncRow("mouthRow", S.mouth);
  syncRow("teethRow", S.teeth);
  syncMultiRow("detailsRow", S.details); syncMultiRow("whoElseRow", S.whoElse);
  $("skinName").textContent = byId(SKIN_TONES, S.skin).name;
  $("hairColorName").textContent = byId(HAIR_COLORS, S.hairColor).name;
  $("eyeName").textContent = byId(EYE_COLORS, S.eyes).name;
  $("toggleHearing").setAttribute("aria-pressed", S.hearingAid ? "true" : "false");
  $("defaultsNote").textContent = "We started with a typical look for " + (CULTURE_NAMES[S.culture] || "your family") + " — tap anything to match your child exactly. It only sticks if it looks like them.";
}
function renderPreview() {
  var frame = $("previewFrame");
  /* A small pop each time the face re-renders, so a tap's effect is
     visible even when the closest portrait stays the same — and the
     picks line under the caption always names what is picked now. */
  frame.classList.remove("pop");
  void frame.offsetWidth;
  frame.classList.add("pop");
  if (S.mode === "animals") {
    frame.innerHTML = '<img src="' + sceneFile(ANIMAL_COVER[S.animal]) + '" alt="Your animal star, from the story pictures" />';
    $("previewCaption").textContent = "Your animal star, ready for the story";
    $("previewPicks").textContent = byId(ANIMALS, S.animal).name;
  } else {
    var p = matchPortrait();
    frame.innerHTML = '<img src="' + p.file + '" alt="Cartoon portrait of the book character, matched to your answers" />';
    var who = S.name ? S.name : "your child";
    $("previewCaption").textContent = "On the cover for " + who;
    var styleName = byId(HAIR_STYLES_BOY.concat(HAIR_STYLES_GIRL), S.hairStyle).name;
    $("previewPicks").textContent = styleName + " · " + byId(HAIR_COLORS, S.hairColor).name + " hair · " + byId(EYE_COLORS, S.eyes).name + " · " + byId(FACE_SHAPES, S.face).name + " face";
  }
}
function setMode(mode) {
  S.mode = mode;
  $("characterChoice").value = mode;
  $("likenessControls").style.display = mode === "likeness" ? "" : "none";
  $("animalControls").style.display = mode === "animals" ? "" : "none";
  renderPreview();
}
$("step1Next").addEventListener("click", function () {
  readStep1();
  if (!S.name) {
    $("nameError").classList.add("show");
    $("childName").focus();
    return;
  }
  $("nameError").classList.remove("show");
  gotoStep(2);
});
document.querySelectorAll("[data-goto]").forEach(function (b) {
  b.addEventListener("click", function () { gotoStep(parseInt(b.dataset.goto, 10)); });
});
$("culturalBackground").addEventListener("change", function () {
  readStep2();
  if (!S.likenessTouched) { applyCultureDefaults(); syncLikenessUI(); if ($("step4").classList.contains("active")) renderPreview(); }
});
/* Boy/girl is picked in step 1, but it decides the portrait in step 4
   — so changing it re-matches the portrait right away, and entering
   step 4 re-reads it (see gotoStep). The portrait match itself puts
   sex first, before every other trait. */
$("childGender").addEventListener("change", function () {
  readStep1();
  /* Boy/girl swaps the hair-style list (8 boy styles, 10 girl
     styles) — same faces, same everything else. If the family
     hasn't fine-tuned the likeness yet, re-apply the background
     defaults so the starting style comes from the new list. */
  if (!S.likenessTouched) applyCultureDefaults();
  buildHairStylePills();
  syncLikenessUI();
  if ($("step4").classList.contains("active")) renderPreview();
});
$("characterChoice").addEventListener("change", function () { setMode(this.value); });
/* Animals Only — one tap: skip Face / Eyes / Hair completely. */
$("animalsOnlyBtn").addEventListener("click", function () {
  setMode("animals");
  $("animalControls").scrollIntoView({ behavior: "smooth", block: "center" });
});
$("toggleHearing").addEventListener("click", function () {
  S.hearingAid = !S.hearingAid; S.likenessTouched = true;
  syncLikenessUI(); renderPreview();
});
$("petName").addEventListener("input", function () { S.pet = this.value; });
function syncElderField() {
  $("elderGroup").hidden = $("storyTopic").value !== "memory-loss" || !!$("customStoryIdea").value.trim();
}
$("storyTopic").addEventListener("change", syncElderField);
$("customStoryIdea").addEventListener("input", syncElderField);
buildSwatches("skinRow", SKIN_TONES, "skin");
buildSwatches("hairColorRow", HAIR_COLORS, "hairColor");
buildSwatches("eyeRow", EYE_COLORS, "eyes");
buildHairStylePills();
buildPills("faceRow", FACE_SHAPES, "face");
buildPills("hairExtraRow", HAIR_EXTRAS, "hairExtra");
buildPills("eyeShapeRow", EYE_SHAPES, "eyeShape");
buildPills("browsRow", BROWS, "brows");
buildPills("glassesRow", GLASSES_TYPES, "glassesType");
buildPills("noseRow", NOSES, "nose");
buildPills("mouthRow", MOUTHS, "mouth");
buildPills("teethRow", TEETH_OPTS, "teeth");
buildMultiPills("detailsRow", CHEEK_DETAILS, "details");
buildMultiPills("whoElseRow", WHO_ELSE, "whoElse");
buildPills("animalRow", ANIMALS, "animal");

/* ================= COUNTRY OF ORIGIN =================
   The United States is first and already chosen. The rest run A to Z. */
var COUNTRIES = "Afghanistan|Albania|Algeria|Andorra|Angola|Antigua and Barbuda|Argentina|Armenia|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Brunei|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Cape Verde|Central African Republic|Chad|Chile|China|Colombia|Comoros|Congo (Brazzaville)|Congo (Kinshasa)|Costa Rica|Croatia|Cuba|Cyprus|Czech Republic|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Fiji|Finland|France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Grenada|Guatemala|Guinea|Guinea-Bissau|Guyana|Haiti|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Israel|Italy|Ivory Coast|Jamaica|Japan|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Mauritania|Mauritius|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Zealand|Nicaragua|Niger|Nigeria|North Korea|North Macedonia|Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|Puerto Rico|Qatar|Romania|Russia|Rwanda|Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Samoa|San Marino|Sao Tome and Principe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Korea|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Sweden|Switzerland|Syria|Taiwan|Tajikistan|Tanzania|Thailand|Timor-Leste|Togo|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkmenistan|Tuvalu|Uganda|Ukraine|United Arab Emirates|United Kingdom|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe";
var NEEDS_THE = /^(Bahamas|Central African|Comoros|Congo|Czech|Dominican|Gambia|Maldives|Marshall|Netherlands|Philippines|Seychelles|Solomon|United)/;
(function () {
  var list = $("homeCountry");
  list.add(new Option("United States (USA)", "", true, true));
  COUNTRIES.split("|").forEach(function (c) {
    list.add(new Option(c, (NEEDS_THE.test(c) ? "the " : "") + c.replace(/ \(.*/, "")));
  });
  list.add(new Option("Somewhere else", "your home country"));
})();

/* ================= WHAT HAS BEEN HARD LATELY? =================
   Looks for everyday words and suggests one of the 18 stories.
   The first match wins, so the most specific ones come first. */
var HARD_WORDS = [
  ["memory-loss", /\b(forget(s|ting|ful)?|forgot|memory|alzheimer\S*|dementia)\b.*\b(grand\w*|nana|papa|bubbe|zayde|nonna|abuel\w+|us|me|names?)\b|\b(grand\w*|nana|papa|bubbe|zayde|nonna|abuel\w+)\b.*\b(forget\w*|forgot|memory|alzheimer\S*|dementia)\b|\b(alzheimer\S*|dementia)/],
  ["dentist", /\b(dentist|dental|cavity|cavities)\b/],
  ["habits-bedtime", /\b(bed|bedtime|sleep\w*|nap\w*|nighttime|night|brush\w*|teeth|toothbrush)\b/],
  ["control-store-toy", /\b(store|stores|shop|shopping|supermarket|buy|target|walmart)\b/],
  ["habits-food", /\b(eat\w*|food\w*|vegetables?|veggies|picky|dinner|lunch|breakfast|meals?|mealtime)\b/],
  ["school-focus", /\b(homework|focus\w*|attention|concentrat\w+|distracted)\b/],
  ["new-baby", /\b(new ?baby|newborn|siblings?|jealous\w*|(baby|little) (brother|sister))\b/],
  ["screen-time", /\b(screens?|tablet|ipad|tv|television|phone|video ?games?|youtube|cartoons?)\b/],
  ["manners-share", /\b(shar(e|es|ing)|turns?|grab\w*|mean|unkind)\b/],
  ["saying-sorry", /\b(sorry|apolog\w+|lying|lies|lied)\b/],
  ["social-friend", /\b(friends?|shy|lonely|left out|alone)\b/],
  ["first-day", /\b(school|preschool|daycare|kindergarten|separation|drop.?off|goodbye)\b/],
  ["control-tantrums", /\b(tantrums?|scream\w*|meltdowns?|hit|hits|hitting|bit(e|es|ing)|kick\w*|throw\w*|yell\w*|angry|anger|mad|cry|cries|crying)\b/],
  ["manners-tidy", /\b(toys?|clean\w*|tidy\w*|mess|messy|pick\w* up)\b/],
  ["manners-listen", /\b(listen\w*|ignor\w+|directions|obey\w*|behav\w+)\b/],
  ["manners-please", /\b(rude|manners|please|thank you|talk\w* back|back.?talk|sass\w*|respect\w*|disrespect\w*)\b/],
  ["school-try", /\b(gives? up|giving up|quit\w*|organized|try|trying|confidence)\b/],
  ["control-calm", /\b(frustrat\w+|calm|patien\w+|impatient|wait\w*|impuls\w+|upset)\b/]
];
function storyForHard(words) {
  var w = words.toLowerCase().replace(/[\u2018\u2019]/g, "'");
  for (var i = 0; i < HARD_WORDS.length; i++) if (HARD_WORDS[i][1].test(w)) return HARD_WORDS[i][0];
  return "";
}
$("hardLately").addEventListener("input", function () {
  var words = this.value.trim(), hint = $("hardLatelyHint"), topic = storyForHard(words);
  if (topic) {
    $("storyTopic").value = topic;
    syncElderField();
    hint.textContent = "We picked “" + $("storyTopic").selectedOptions[0].text + "” for you. You can change it below.";
  } else if (words.length > 3) {
    hint.textContent = "We don't have a match yet. Choose the closest topic below, or type your own idea.";
  } else {
    hint.textContent = "Tell us in a few words and we'll suggest a story.";
  }
});

/* Generate */
$("generateBtn").addEventListener("click", function () {
  readStep1(); readStep2(); readStep3();
  S.mode = $("characterChoice").value;
  S.pet = $("petName").value;
  if (!S.name) { gotoStep(1); $("nameError").classList.add("show"); showScreen("wizardScreen"); return; }
  /* Daily limit: one book a day, period. One more today only with the
     code Marv emails back after they ask at EXTRA_BOOK_EMAIL. */
  if (booksLeftToday() <= 0) {
    refreshLimitUI();
    var msg = $("promoMsg");
    var recNow = loadDaily();
    if (recNow.promo) {
      msg.textContent = "That's your book for today, plus your one extra — that's it for today. Come back tomorrow for another.";
    } else {
      msg.textContent = "That's today's book made — one a day. Want one more today? Email Marv at " + CONFIG.EXTRA_BOOK_EMAIL + " to ask (button just below), and enter the code he sends you here. Or come back tomorrow.";
    }
    msg.className = "promo-msg err";
    $("promoBox").scrollIntoView({ behavior: "smooth", block: "center" });
    var emailBtn = $("emailMarvBtn");
    if (emailBtn && !recNow.promo) emailBtn.focus(); else $("promoInput").focus();
    return;
  }
  showScreen("thinkingScreen");
  var msgs = [
    "Finding " + S.name + "'s character in the storybook gallery…",
    "Choosing the story pictures…",
    "Putting all the pages together…"
  ];
  $("thinkingTitle").textContent = "Making " + S.name + "'s book…";
  var progress = 0;
  var fill = $("progressFill"), status = $("thinkingStatus");
  status.textContent = msgs[0];
  var iv = setInterval(function () {
    progress += 25;
    fill.style.width = progress + "%";
    if (progress === 50) status.textContent = msgs[1];
    if (progress === 75) status.textContent = msgs[2];
    if (progress >= 100) {
      clearInterval(iv);
      setTimeout(function () {
        buildBook();
        /* Count this book against today's limit, and save it to the
           person's My Books shelf (BOOK STORAGE section above). */
        var rec = loadDaily(); rec.count += 1; saveDaily(rec);
        saveCurrentBook();
        renderShelf();
        refreshLimitUI();
        currentPage = 1;
        buildOverview();
        showScreen("readerScreen");
        renderPage();
        $("saveStatus").textContent = "This book is saved on your My Books shelf (first screen) — it stays on this device, so you can reopen it whenever you come back.";
      }, 500);
    }
  }, 700);
});

/* ================= READER ================= */
function renderPage() {
  var p = bookPages[currentPage - 1];
  if (!p) return;
  $("pageCounter").textContent = "Page " + currentPage + " of " + bookPages.length;
  $("pageTitle").textContent = p.cover ? p.title : (p.blocks ? p.title : "");
  showArt($("illoFrame"), p, "Picture for this page of the story");
  $("storyText").textContent = "";
  $("storyText").classList.toggle("grown", !!p.blocks);
  if (p.blocks) {
    p.blocks.forEach(function (b) {
      var para = document.createElement("p"), strong = document.createElement("strong");
      if (b[0]) { strong.textContent = b[0] + " "; para.appendChild(strong); }
      para.appendChild(document.createTextNode(b[1]));
      $("storyText").appendChild(para);
    });
  } else {
    $("storyText").textContent = keepLastTwo(p.text);
  }
  /* The QR code is a real image file (qr-book.png) sitting in
     the page — it always shows, no script or CDN needed. */
  $("qrBox").style.display = p.qr ? "flex" : "none";
  $("prevBtn").disabled = currentPage === 1;
  $("nextBtn").disabled = currentPage === bookPages.length;
  $("prevBtn").style.opacity = currentPage === 1 ? "0.45" : "";
  $("nextBtn").style.opacity = currentPage === bookPages.length ? "0.45" : "";
  var dots = $("pageDots").children;
  for (var i = 0; i < dots.length; i++) dots[i].className = i === currentPage - 1 ? "now" : "";
}
function buildDots() {
  var wrap = $("pageDots");
  wrap.innerHTML = "";
  for (var i = 1; i <= bookPages.length; i++) {
    (function (n) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Go to page " + n);
      b.addEventListener("click", function () { currentPage = n; renderPage(); });
      wrap.appendChild(b);
    })(i);
  }
}
/* Shows a picture. view 1 is a close-up, view 2 a mirrored close-up. */
function showArt(frame, p, alt) {
  frame.innerHTML = "";
  var img = document.createElement("img");
  img.src = p.img; img.alt = alt;
  if (p.view) img.className = p.view === 2 ? "close-up mirrored" : "close-up";
  frame.appendChild(img);
}
function fillPageMenu() {
  $("onePage").innerHTML = bookPages.map(function (p, i) {
    var label = p.cover ? "Cover" : (p.blocks ? p.title : p.text);
    if (label.length > 38) label = label.slice(0, 36).trim() + "…";
    return '<option value="' + i + '">Page ' + (i + 1) + ": " + esc(label) + "</option>";
  }).join("");
}
function buildOverview() {
  buildDots();
  fillPageMenu();
  var grid = $("overviewGrid");
  grid.innerHTML = "";
  bookPages.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "thumb";
    b.innerHTML = '<span class="thumb-art"></span><span class="thumb-label">Page ' + (i + 1) + (p.blocks ? " — " + esc(p.title) : "") + "</span>";
    showArt(b.firstChild, p, "");
    b.addEventListener("click", function () {
      currentPage = i + 1; renderPage();
      window.scrollTo(0, 0);
    });
    grid.appendChild(b);
  });
}
$("prevBtn").addEventListener("click", function () { if (currentPage > 1) { currentPage--; renderPage(); } });
$("nextBtn").addEventListener("click", function () { if (currentPage < bookPages.length) { currentPage++; renderPage(); } });
$("menuBtn").addEventListener("click", function () { renderShelf(); refreshLimitUI(); showScreen("wizardScreen"); gotoStep(1); });
$("startBtn").addEventListener("click", function () { showScreen("wizardScreen"); });
/* The sample is a real book, made the same way. It is not saved and
   does not use up the family's free book for the day. */
$("sampleBtn").addEventListener("click", function () {
  var mine = JSON.stringify(S), topic = $("storyTopic").value;
  S.name = "Maya"; S.gender = "girl"; S.skin = "deepbrown"; S.hairStyle = "bun"; S.hairColor = "black"; S.mode = "likeness";
  $("storyTopic").value = "memory-loss";
  buildBook();
  S = JSON.parse(mine); S.name = "Maya"; $("storyTopic").value = topic;
  currentPage = 1; buildOverview(); showScreen("readerScreen"); renderPage();
  $("saveStatus").textContent = "This is a sample book. Tap Make Another to make your own.";
});
$("textSizeBtn").addEventListener("click", function () {
  var el = $("storyText");
  var large = el.classList.toggle("large");
  this.setAttribute("aria-pressed", large ? "true" : "false");
});
$("overviewBtn").addEventListener("click", function () {
  var grid = $("overviewGrid");
  var show = grid.classList.toggle("show");
  this.setAttribute("aria-pressed", show ? "true" : "false");
});
$("gotoPrintBtn").addEventListener("click", function () {
  $("printBox").scrollIntoView({ behavior: "smooth", block: "start" });
});
document.addEventListener("keydown", function (e) {
  if (!$("readerScreen").classList.contains("active")) return;
  if (e.key === "ArrowRight" && currentPage < bookPages.length) { currentPage++; renderPage(); }
  if (e.key === "ArrowLeft" && currentPage > 1) { currentPage--; renderPage(); }
});

/* ================= SMALL HELPERS ================= */
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function pad2(n) { return (n < 10 ? "0" : "") + n; }

/* ================= ZIP WRITER =================
   Makes a plain, uncompressed zip file. No outside library. */
var CRC_TABLE = null;
function crc32(u8) {
  if (!CRC_TABLE) {
    CRC_TABLE = [];
    for (var n = 0; n < 256; n++) {
      var c = n;
      for (var k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      CRC_TABLE[n] = c >>> 0;
    }
  }
  var crc = 0xFFFFFFFF;
  for (var i = 0; i < u8.length; i++) crc = CRC_TABLE[(crc ^ u8[i]) & 0xFF] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function strBytes(str) {
  var u = new Uint8Array(str.length);
  for (var i = 0; i < str.length; i++) u[i] = str.charCodeAt(i) & 0xFF;
  return u;
}
function blobToU8(blob) {
  if (blob.arrayBuffer) return blob.arrayBuffer().then(function (buf) { return new Uint8Array(buf); });
  return new Promise(function (resolve) {
    var fr = new FileReader();
    fr.onload = function () { resolve(new Uint8Array(fr.result)); };
    fr.readAsArrayBuffer(blob);
  });
}
function makeZipBlob(files) {
  return Promise.all(files.map(function (f) {
    return blobToU8(f.blob).then(function (u) { return { name: f.name, data: u }; });
  })).then(function (items) {
    var now = new Date();
    var dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xFFFF;
    var dosDate = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;
    var chunks = [], central = [], offset = 0;
    items.forEach(function (it) {
      var nameB = strBytes(it.name);
      var crc = crc32(it.data), size = it.data.length;
      var lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
      lh.setUint16(8, 0, true); lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, size, true); lh.setUint32(22, size, true);
      lh.setUint16(26, nameB.length, true); lh.setUint16(28, 0, true);
      chunks.push(new Uint8Array(lh.buffer), nameB, it.data);
      var ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint16(10, 0, true); ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, size, true); ch.setUint32(24, size, true);
      ch.setUint16(28, nameB.length, true); ch.setUint32(42, offset, true);
      central.push(new Uint8Array(ch.buffer), nameB);
      offset += 30 + nameB.length + size;
    });
    var cdStart = offset, cdSize = 0;
    central.forEach(function (c) { cdSize += c.length; });
    var end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true);
    end.setUint16(8, items.length, true); end.setUint16(10, items.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, cdStart, true);
    return new Blob(chunks.concat(central, [new Uint8Array(end.buffer)]), { type: "application/zip" });
  });
}
/* ================= QUESTION & REVIEW ================= */
$("reviewSendBtn").addEventListener("click", function () {
  var first = $("reviewFirst").value.trim();
  var last = $("reviewLast").value.trim();
  var kind = $("reviewKind").value;
  var msg = $("reviewText").value.trim();
  if (!msg) {
    $("reviewError").classList.add("show");
    $("reviewText").focus();
    return;
  }
  $("reviewError").classList.remove("show");
  var displayName = first ? (last ? first + " " + last.charAt(0).toUpperCase() + "." : first) : "A TaleTot family";
  var subject = kind === "Review" ? "Book review from " + displayName : "Question from " + displayName;
  var body = msg + "\n\n— " + displayName;
  if (kind === "Review") body += "\n(You may share this review with my first name and last initial.)";
  window.location.href = "mailto:info@caregiversinfo.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
});

/* Fill the psychology-principles list in the reader (the same list is
   printed at the end of the print/download files via noteHtml). */
$("principlesList").innerHTML = PRINCIPLES.map(function (pr) {
  return "<li><strong>" + esc(pr.name) + ":</strong> " + esc(pr.text) + "</li>";
}).join("");

/* ================= PRIVATE PHOTO REFERENCE =================
   Explicitly local-only. No fetch, remote model call, server upload, base64
   encoding, or localStorage for the child's photograph. Only object URLs.
   The photograph NEVER enters bookPages or exports. It is a temporary
   visual guide for the parent choosing the closest existing cartoon. */
(function () {
  var photoURL = null;
  var input = $("localPhotoInput");
  var preview = $("localPhotoPreview");
  var area = $("localPhotoArea");
  function clearPrivatePhoto() {
    if (photoURL) { URL.revokeObjectURL(photoURL); photoURL = null; }
    input.value = "";
    preview.removeAttribute("src");
    preview.hidden = true;
    $("localPhotoStatus").textContent = "Your photo is removed.";
  }
  $("noPhotoBtn").addEventListener("click", function () {
    clearPrivatePhoto(); area.hidden = true;
    $("noPhotoBtn").setAttribute("aria-pressed", "true");
    $("usePhotoBtn").setAttribute("aria-pressed", "false");
  });
  $("usePhotoBtn").addEventListener("click", function () {
    area.hidden = false;
    $("noPhotoBtn").setAttribute("aria-pressed", "false");
    $("usePhotoBtn").setAttribute("aria-pressed", "true");
  });
  $("deleteLocalPhotoBtn").addEventListener("click", clearPrivatePhoto);
  input.addEventListener("change", function () {
    clearPreviewOnly();
    var f = input.files && input.files[0];
    if (!f) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(f.type) || f.size > 15 * 1024 * 1024) {
      input.value = "";
      $("localPhotoStatus").textContent = "Choose a JPEG, PNG, WebP, or GIF smaller than 15 MB.";
      return;
    }
    photoURL = URL.createObjectURL(f);
    preview.src = photoURL;
    preview.hidden = false;
    $("localPhotoStatus").textContent = "Now pick the closest skin, hair and eyes below. We never store your photo.";
  });
  function clearPreviewOnly() {
    if (photoURL) { URL.revokeObjectURL(photoURL); photoURL = null; }
    preview.removeAttribute("src"); preview.hidden = true;
  }
  window.addEventListener("pagehide", clearPrivatePhoto);
})();

/* Init */
/* The QR link always comes from BOOK_URL (the book site) — never
   from SITE_URL (the app site picked at the top of this script). */
$("qrLink").href = BOOK_URL;
applyCultureDefaults();
syncLikenessUI();
renderShelf();
refreshLimitUI();
syncElderField();
gotoStep(1);
if (loadShelf().length) showScreen("wizardScreen");
