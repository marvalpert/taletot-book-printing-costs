/* TaleTot: the questions, the bookshelf and the reader */
"use strict";

/* ================= STATE ================= */
var S = {
  name: "", age: "preschool", gender: "",      /* gender: girl, boy or nonbinary (words only) */
  roots: [],                                    /* looks, as words from ROOTS */
  star: "girl", look: "",                       /* look is the id of the painted child */
  family: "mom-dad", parentNames: "", siblings: "",
  mode: "likeness", animal: "bunny", topic: "", pet: "",
  childWay: ""                                  /* "photo" (I have a picture) or "ours" */
};
function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return list[0]; }
/* "mom dad", "Mom, Dad" and "Mom and Dad" all become "Mom and Dad". */
var GROWN_UP_WORD = /^(mom|mommy|mama|mum|mummy|dad|daddy|papa|grandma|grandpa|nana|papi|mami|abuela|abuelo)$/i;
function namesIn(texts) {
  var out = [];
  texts.forEach(function (t) {
    t.split(/\s*[,;&\n]\s*|\s+and\s+/i).forEach(function (n) {
      n = n.trim().replace(/\s+/g, " ").replace(/^and /i, "");
      var words = n.split(" ");
      (words.length > 1 && words.every(function (w) { return GROWN_UP_WORD.test(w); }) ? words : [n]).forEach(function (w) { if (w) out.push(w.charAt(0).toUpperCase() + w.slice(1)); });
    });
  });
  return out;
}
function nameList(texts) {
  var n = namesIn(texts);
  return n.length < 3 ? n.join(" and ") : n.slice(0, -1).join(", ") + " and " + n[n.length - 1];
}
function familyLabel() {
  if (S.parentNames.trim()) return nameList([S.parentNames]);
  var f = readFamily(S.family);
  if (f) {
    var words = ["Mom", "Mama"].slice(0, f.mom.length).concat(["Dad", "Papa"].slice(0, f.dad.length));
    if (!words.length) words = (f.grandma.length ? ["Grandma"] : []).concat(f.grandpa.length ? ["Grandpa"] : []);
    return words.length > 1 ? words.slice(0, -1).join(", ") + " and " + words[words.length - 1] : words[0] || "Mom and Dad";
  }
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
  DAILY_LIMIT: 50,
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
  try { window.localStorage.setItem(key, val); return true; } catch (e) { return false; /* in-memory copy already kept */ }
}
var SHELF_KEY = "gembook.shelf.v1";
var LIMIT_KEY = "gembook.daily.v1";

/* BACKEND HOOK (load): returns this person's saved books, newest first. */
function loadShelf() {
  try {
    var books = JSON.parse(storeGet(SHELF_KEY) || "[]");
    return Array.isArray(books) ? books.filter(Boolean) : [];
  } catch (e) { return []; }
}
function writeShelf(books) { return storeSet(SHELF_KEY, JSON.stringify(books)); }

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
  return writeShelf(books);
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
  /* Photos are never saved, so an opened book has the drawn cover and first letters. */
  makeLivePages(bookPages, null, []).then(function () { buildOverview(); renderPage(); });
  buildOverview();
  showScreen("readerScreen");
  renderPage();
  $("saveStatus").textContent = "Opened from My Books. Photos are not kept, so add them again if you want them in a new copy.";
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
    card.innerHTML = '<img data-art="' + esc(b.pages && b.pages[0] && b.pages[0].img || "") + '" data-width="480" alt="" />'
      + '<div class="sc-body"><span class="sc-title"></span>'
      + '<span class="sc-meta">For ' + esc(b.name || "") + " · " + dateStr + "</span></div>"
      + '<div class="sc-actions"><button type="button" class="btn teal sc-open">Open</button>'
      + '<button type="button" class="btn secondary sc-remove">Remove</button></div>';
    card.querySelector(".sc-title").textContent = b.title || "My TaleTot";
    card.querySelector(".sc-open").addEventListener("click", function () { openBook(b.id); });
    card.querySelector(".sc-remove").addEventListener("click", function () {
      /* The first tap asks, the second tap removes. */
      if (this.dataset.sure) { removeBook(b.id); return; }
      this.dataset.sure = "1"; this.textContent = "Tap again to remove";
    });
    grid.appendChild(card);
  });
  showPictures(grid);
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
var QR_FILE = "assets/images/qr-book.png";
function elderName() { return $("elderName").value.trim() || "Grandma"; }
function fillText(t) {
  /* The grandparent who forgets can be the child's only grown-up, and then speaks for themselves. */
  if (familyLabel().toLowerCase() === elderName().toLowerCase()) t = t.replace("{elder}'s brain is", "My brain is").replace("No, no. {elder} is sick", "No, no. I am sick");
  if (familyIsPlural()) {
    /* "Mom and Dad say", but "a hug from Mom and Dad makes". */
    t = t.replace(/((?:with|from) )?\{family\} ([a-z]+)/g, function (all, before, verb) { return before ? all : "{family} " + (PLURAL_VERBS[verb] || verb); })
      .replace(/([a-z]+) \{family\}/g, function (all, verb) { return /^(says|asks|whispers)$/.test(verb) ? PLURAL_VERBS[verb] + " {family}" : all; });
  }
  return t.replace(/\{name\}/g, function () { return S.name; }).replace(/\{family\}/g, familyLabel).replace(/\{elder\}/g, elderName);
}
function buildBook(family) {
  family = family || [];
  var custom = $("customStoryIdea").value.trim();
  var topicKey = S.topic;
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
  if (S.age === "toddler") story = { beats: custom ? toddlerCustomBeats(custom) : TODDLER[topicKey], note: story.note };
  /* Older children get two lines. */
  else story = { beats: story.beats.map(function (b, i) { return (b + " " + MORE[topicKey][i]).replace(b + " “", /”$/.test(b) ? b.slice(0, -1) + " " : b + " “"); }), note: story.note };
  var todo = ACTIVITIES[topicKey];
  bookPages = [];
  startPicking(story.beats.map(function (b, i) { return pageImgKey(topicKey, i); }));
  function pick(key) { return pickKidImg(key); }
  /* The tips show a moment from this same story, turned around. */
  function helpPicture(n) { return { img: sceneArt(pageImgKey(topicKey, todo.pics[n])), view: 3 }; }
  function addPage(page, picture) { page.img = picture.img; page.view = picture.view; bookPages.push(page); }

  title = fillText(title);
  var note = {};
  Object.keys(story.note).forEach(function (k) { note[k] = fillText(story.note[k]); });

  var cast = [];
  if ((S.pet || "").trim()) cast.push(S.pet.trim());
  var coverLine = S.siblings.trim() ? "With love for " + S.siblings.trim() + ", too." : "";
  var country = $("homeCountry").value;
  if (country && country !== "your home country") coverLine += (coverLine ? " " : "") + "With family roots in " + country + ".";
  if (cast.length) coverLine += (coverLine ? " " : "") + "Also starring " + cast.join(", ") + ".";
  addPage({ title: title, cover: true, byName: "A TaleTot made for " + S.name, text: coverLine ? coverLine + " By Marv Alpert." : "By Marv Alpert" },
    { img: coverArt(), view: 0 });

  /* The My Family page takes the place of the activity page, so the book
     always has 20 pages. One activity then moves to the "At Home" page. */
  if (family.length) addPage({ title: "My Family", people: family.map(function (p) { return p.name.trim(); }) }, { img: sceneArt("rainbow-wave"), view: 0 });
  story.beats.forEach(function (text, i) {
    addPage({ title: title, text: fillText(text) }, pick(pageImgKey(topicKey, i)));
  });
  addPage({ title: "For Grown-Ups: Talking About It", blocks: [["The lesson.", note.lesson], ["Talk about it.", note.talk], ["Practice together.", note.practice]] }, helpPicture(0));
  addPage({ title: "For Grown-Ups: At Home", blocks: [["", note.deal]].concat(country ? [["Share your roots.", "Teach " + S.name + " a song, a food or a word from " + country + "."]] : []).concat(family.length ? [["Do it together.", fillText(todo.list[1])]] : []) }, helpPicture(1));
  if (!family.length) addPage({ title: "Let's Do It Together", draw: true, blocks: [["Draw it.", "Draw " + fillText(todo.list[0])], ["Make it.", fillText(todo.list[1])], ["Play it.", fillText(todo.list[2])]]
    .concat(S.siblings.trim() ? [["Everyone can play.", "Ask " + S.siblings + " to join in."]] : []) }, helpPicture(0));
  addPage({ title: "Made With Love by Marv", qr: true, blocks: [
    ["", "Marv Alpert taught 4th grade and studied to be a school psychologist. He made TaleTot as a free gift to families."],
    ["Know someone caring for a person with memory loss?", "Marv's book, “Alzheimer's Caregiving With Love, Laughter, and a Plan,” was written with Bruce Howell for them."],
    ["Thank you to the aides.", "Many came from Africa and Haiti, and they cared for our family with love."],
    ["Pass it on.", "If this book helped, please tell another family: caregiversinfo.com/kidsbook"]
  ] }, { img: sceneArt("goodbye"), view: 0 });

  $("noteLesson").textContent = note.lesson;
  $("noteDeal").textContent = note.deal;
  $("noteTalk").textContent = note.talk;
  $("notePractice").textContent = note.practice;
}

/* ================= THE QUESTIONS =================
   One question on each screen. The child's age is asked on the first page.
   Screens that don't apply are skipped. */
var step = "name";
function stepList() {
  return ["roots", "name", "say", "have"].concat(S.childWay === "photo" ? ["photo"] : [], ["look", "story"],
    !$("customStoryIdea").value.trim() && S.topic === "memory-loss" ? ["elder"] : [], ["family"], S.childWay === "photo" ? ["faces"] : [], ["more"]);
}
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(function (s) { s.classList.toggle("active", s.id === id); });
  window.scrollTo(0, 0);
  rememberPlace();
}
/* ---------- the browser's own Back button ----------
   Each question, and the open book, is a place the browser can go back to. */
var places = [], placeAt = -1, placeTimer = 0;
function placeNow() {
  var on = document.querySelector(".screen.active").id;
  return on === "wizardScreen" ? "step:" + step : on;
}
function rememberPlace() {
  clearTimeout(placeTimer);
  placeTimer = setTimeout(function () {
    var now = placeNow();
    if (now === "thinkingScreen" || now === places[placeAt]) return;
    try {
      if (placeAt > 0 && places[placeAt - 1] === now) { history.back(); return; }
      places = places.slice(0, placeAt + 1).concat(now);
      history[placeAt < 0 ? "replaceState" : "pushState"]({ taletot: placeAt + 1, place: now }, "");
      placeAt += 1;
    } catch (e) { /* some previews don't allow this, and the buttons on the page still work */ }
  }, 0);
}
window.addEventListener("popstate", function (e) {
  var s = e.state;
  if (!s || s.taletot === undefined) return;
  document.querySelectorAll("dialog[open]").forEach(function (d) { if (d.id !== "waitBox" || !$("waitDone").hidden) d.close(); });
  var known = places[s.taletot] === s.place;
  placeAt = s.taletot;
  if (!known) { places = []; for (var i = 0; i <= placeAt; i++) places.push(i === placeAt ? s.place : ""); }
  if (placeNow() === s.place) return;
  var id = s.place.slice(5);
  if (/^step:/.test(s.place) && known && stepList().indexOf(id) >= 0) { showScreen("wizardScreen"); gotoStep(id); }
  else if (s.place === "readerScreen" && bookPages.length) { showScreen("readerScreen"); renderPage(); }
  else { renderShelf(); showScreen("welcomeScreen"); }
});
function gotoStep(id) {
  var list = stepList(), at = list.indexOf(id);
  step = id;
  document.querySelectorAll(".wizard-step").forEach(function (s) { s.classList.toggle("active", s.id === "step-" + id); });
  $("stepsBar").innerHTML = list.map(function (_, i) { return '<div class="seg' + (i <= at ? " done" : "") + '"></div>'; }).join("");
  $("stepWords").textContent = "Question " + (at + 1) + " of " + list.length;
  S.name = $("childName").value.trim();
  document.querySelectorAll(".kid-name").forEach(function (el) { el.textContent = S.name || "your child"; });
  if (id === "have") { setPicture("oursPic", artKey("face", S.look || STARS.filter(fitsKid)[0].id)); showPictures($("step-have")); }
  if (id === "roots") { $("rootSearch").value = ""; renderRoots(); }
  if (id === "name") $("childName").focus({ preventScroll: true });
  if (id === "look") renderKids();
  if (id === "story") renderStories();
  if (id === "family") syncFamily();
  if (id === "faces") renderPeople();
  window.scrollTo(0, 0);
  rememberPlace();
}
function nextStep() { var list = stepList(); gotoStep(list[list.indexOf(step) + 1]); }
function backStep() {
  var list = stepList(), at = list.indexOf(step);
  if (at > 0) gotoStep(list[at - 1]); else showScreen("welcomeScreen");
}
document.querySelectorAll("[data-back]").forEach(function (b) { b.addEventListener("click", backStep); });
document.querySelectorAll("[data-next]").forEach(function (b) { b.addEventListener("click", nextStep); });
/* One tap picks one answer from a row of buttons. */
function choiceRow(id, onPick) {
  var row = $(id);
  row.addEventListener("click", function (e) {
    var b = e.target.closest("button[data-value]");
    if (!b) return;
    markRow(id, b.dataset.value);
    onPick(b.dataset.value);
  });
}
function markRow(id, value) {
  $(id).querySelectorAll("button[data-value]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.value === value ? "true" : "false"); });
}
choiceRow("ageRow", function (v) { S.age = v; showScreen("wizardScreen"); gotoStep("roots"); });
choiceRow("genderRow", function (v) {
  S.gender = v;
  /* A new answer starts the child choice over, unless the pick still fits. */
  if (v !== "nonbinary" && S.star !== v) { S.star = v; S.look = ""; }
  nextStep();
});
choiceRow("childWay", function (v) { S.childWay = v; nextStep(); });
$("childName").addEventListener("input", function () { if (this.value.trim()) $("nameError").classList.remove("show"); });
$("childName").addEventListener("keydown", function (e) { if (e.key === "Enter") $("nameNext").click(); });
$("nameNext").addEventListener("click", function () {
  var hasName = !!$("childName").value.trim();
  $("nameError").classList.toggle("show", !hasName);
  if (hasName) nextStep(); else $("childName").focus();
});
$("photoNext").addEventListener("click", nextStep);

/* ---------- pick a child by picture ---------- */
function pictureButton(kind, value, label, on, caption) {
  return '<button type="button" class="face" data-kind="' + kind + '" data-value="' + value + '" aria-pressed="' + on + '" aria-label="' + esc(label) + '">'
    + '<img data-art="' + artKey("face", value) + '" data-width="480" alt="" />' + (caption ? "<span>" + esc(caption) + "</span>" : "") + "</button>";
}
function fitsKid(k) { return S.gender === "nonbinary" || k.girl === (S.gender === "girl"); }
function wordRow(value, word, face, on) {
  /* Four words break as two and two, so no word is left alone on a line. */
  var w = word.split(" "); if (w.length === 4) word = w[0] + "\u00a0" + w[1] + " " + w[2] + "\u00a0" + w[3];
  return '<button type="button" class="word-row" data-value="' + value + '" aria-pressed="' + on + '">' + facePic(face) + "<span>" + esc(word) + "</span></button>";
}
/* A bigger picture opens right under the word that was tapped. */
function showUnder(b, html) {
  document.querySelectorAll(".word-show").forEach(function (o) { o.remove(); });
  if (!b) return;
  var box = document.createElement("div");
  box.className = "word-show"; box.setAttribute("role", "status"); box.innerHTML = html;
  b.after(box);
}
function showStar(b) {
  if (!b) return;
  showUnder(b, '<span class="word-pic"><img data-art="' + artKey("face", b.dataset.value) + '" data-width="480" alt="" /></span><p>This is ' + esc(S.name || "your child") + " on every&nbsp;page.</p>");
  showPictures($("starRow"));
}
/* ---------- how the child should look, one or more. Only a picked country goes on the cover ---------- */
var MOST_ROOTS = 4;
function pickedRoots() { return ROOTS.filter(function (r) { return (S.roots || []).indexOf(r.word) >= 0; }); }
function listWords(words, last) { return words.length < 2 ? words.join("") : words.slice(0, -1).join(", ") + " " + last + " " + words[words.length - 1]; }
function orWords(words) { return (/^[AEIOU]/.test(words[0] || "") ? "an " : "a ") + listWords(words, "or"); }
function rootsLine() { return listWords(pickedRoots().map(function (r) { return r.cover; }), "and"); }
function renderRoots() {
  $("rootList").innerHTML = ROOTS.map(function (r) {
    return '<button type="button" class="word-row pair" data-value="' + esc(r.word) + '" aria-pressed="' + (S.roots.indexOf(r.word) >= 0) + '">' + facePic(r.girl) + facePic(r.boy) + "<span>" + esc(r.word) + "</span></button>";
  }).join("");
  syncRoots();
}
function syncRoots() {
  var typed = $("rootSearch").value.trim().toLowerCase(), shown = 0;
  $("rootList").querySelectorAll(".word-row").forEach(function (b) {
    var word = b.dataset.value;
    b.setAttribute("aria-pressed", S.roots.indexOf(word) >= 0);
    b.hidden = word.toLowerCase().indexOf(typed) < 0;
    if (!b.hidden) shown += 1;
  });
  $("rootNone").hidden = shown > 0;
  $("rootPicked").textContent = S.roots.length ? "You picked " + rootsLine() + "." : "";
  $("rootsNext").textContent = S.roots.length || $("homeCountry").value ? "Next" : "Skip";
}
$("homeCountry").addEventListener("change", syncRoots);
$("rootSearch").addEventListener("input", function () { showUnder(null); syncRoots(); });
$("rootList").addEventListener("click", function (e) {
  var b = e.target.closest(".word-row");
  if (!b) return;
  var root = ROOTS.filter(function (r) { return r.word === b.dataset.value; })[0], at = S.roots.indexOf(root.word);
  if (at >= 0) { S.roots.splice(at, 1); showUnder(null); }
  else if (S.roots.length >= MOST_ROOTS) showUnder(b, "<p>You can pick up to four. Tap one you picked to take it&nbsp;off.</p>");
  else {
    S.roots.push(root.word);
    showUnder(b, '<span class="word-pic">' + facePic(root.girl) + '</span><span class="word-pic">' + facePic(root.boy) + "</span>");
  }
  syncRoots();
});
function renderKids() {
  var human = S.mode !== "animals";
  /* Children who match a picked background come first. The parent always chooses. */
  var roots = pickedRoots();
  function match(k) { return roots.some(function (r) { return starFits(r, k.id); }); }
  /* ...and a child made for exactly that background, such as Kenyan, is at the very top. */
  function own(k) { return roots.some(function (r) { return r.word.toLowerCase().replace(/ /g, "-") === k.id.replace(/^(girl|boy)-/, ""); }) ? 1 : 0; }
  var kids = STARS.filter(fitsKid), first = kids.filter(match).sort(function (a, b) { return own(b) - own(a); });
  $("starRow").innerHTML = first.concat(kids.filter(function (k) { return !match(k); })).map(function (k) { return wordRow(k.id, k.name, ON_SHEET[k.id], human && k.id === S.look); }).join("");
  var none = roots.filter(function (r) { return !first.some(function (k) { return starFits(r, k.id); }); });
  $("lookNote").hidden = !none.length;
  $("lookNote").textContent = "We don't have " + orWords(none.map(function (r) { return r.cover; })) + (S.gender === "nonbinary" ? " child" : S.gender === "girl" ? " girl" : " boy") + " in the stories yet. Pick the child who looks closest.";
  if (human && S.look) showStar($("starRow").querySelector('[aria-pressed="true"]'));
  $("animalRow").innerHTML = ANIMALS.map(function (a) { return pictureButton("animal", a.id, a.name, !human && S.animal === a.id, a.name); }).join("");
  $("lookSub").textContent = S.childWay === "photo" ? "This child acts out the story. Your picture is on the cover." : "The same child is on every page.";
  showPictures($("step-look"));
  syncLook();
}
function childPhoto() { return S.childWay === "photo" ? coverPhoto : null; }
function setPicture(id, art) { var img = $(id); img.dataset.art = art; img.dataset.width = 480; }
function syncLook() { $("lookNext").disabled = S.mode !== "animals" && !S.look; }
$("step-look").addEventListener("click", function (e) {
  var b = e.target.closest(".face, .word-row");
  if (!b) return;
  var v = b.dataset.value, kind = b.dataset.kind;

  if (kind === "animal") { S.mode = "animals"; S.animal = v; S.look = ""; }
  else { S.mode = "likeness"; S.look = v; S.star = kidById(v).girl ? "girl" : "boy"; }
  $("step-look").querySelectorAll(".face, .word-row").forEach(function (f) { f.setAttribute("aria-pressed", f === b ? "true" : "false"); });
  if (kind === "animal") showUnder(null); else showStar(b);
  b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  syncLook();
});
$("lookNext").addEventListener("click", nextStep);

/* ---------- pick a story by picture ---------- */
var STORY_CARDS = [
  { group: "Every day", list: [["habits-bedtime", "Bedtime and brushing teeth", "sleep-tight"], ["habits-food", "How to try a new food", "food-taste"], ["screen-time", "When screen time is over", "feelings"], ["manners-tidy", "Tidying up toys", "tidy-bin"]] },
  { group: "Big feelings", list: [["control-tantrums", "Tantrums and big feelings", "tower-fall"], ["control-calm", "Calming down", "calm-breath"], ["control-store-toy", "Wanting a toy at the store", "store-toy"], ["school-try", "Not giving up", "tie-shoes"]] },
  { group: "Hard moments", list: [["memory-loss", "A grandparent who forgets", "listening"], ["new-baby", "A new baby", "parents-hug"], ["dentist", "A visit to the dentist", "dentist-hello"], ["first-day", "The first day of school", "door-wave"]] },
  { group: "Getting along", list: [["manners-please", "Please and thank you", "apple"], ["manners-share", "Sharing and taking turns", "play-blocks"], ["manners-listen", "How to listen the first time", "puzzle"], ["saying-sorry", "Saying sorry", "tower-fall"], ["social-friend", "Making friends", "friends"], ["school-focus", "How to focus at school", "school-desk"]] }
];
function storyName(key) {
  var name = "";
  STORY_CARDS.forEach(function (g) { g.list.forEach(function (c) { if (c[0] === key) name = c[1]; }); });
  return name;
}
function renderStories() {
  $("storyCards").innerHTML = STORY_CARDS.map(function (g) {
    return "<h3>" + g.group + '</h3><div class="story-grid">' + g.list.map(function (c) {
      return '<button type="button" class="story-card" data-topic="' + c[0] + '" aria-pressed="' + (S.topic === c[0]) + '"><img data-art="' + esc(sceneArt(c[2], c[0])) + '" data-width="480" alt="" /><span>' + c[1] + "</span></button>";
    }).join("") + "</div>";
  }).join("");
  showPictures($("storyCards"));
  syncStory();
}
function syncStory() {
  var custom = $("customStoryIdea").value.trim();
  $("storyCards").querySelectorAll(".story-card").forEach(function (b) { b.setAttribute("aria-pressed", !custom && b.dataset.topic === S.topic ? "true" : "false"); });
  $("storyNext").disabled = !custom && !S.topic;
  $("pickedStory").textContent = custom ? "Your own idea: " + custom : S.topic ? storyName(S.topic) : "";
}
$("storyCards").addEventListener("click", function (e) {
  var b = e.target.closest(".story-card");
  if (!b) return;
  S.topic = b.dataset.topic;
  $("customStoryIdea").value = "";
  syncStory();
});
$("customStoryIdea").addEventListener("input", syncStory);
$("storyNext").addEventListener("click", nextStep);

/* ---------- family (all optional) ---------- */
/* ================= COUNTRY OF ORIGIN =================
   The United States is first and already chosen. The rest run A to Z. */
var COUNTRIES = "Afghanistan|Albania|Algeria|Andorra|Angola|Antigua and Barbuda|Argentina|Armenia|Australia|Austria|Azerbaijan|Bahamas|Bahrain|Bangladesh|Barbados|Belarus|Belgium|Belize|Benin|Bhutan|Bolivia|Bosnia and Herzegovina|Botswana|Brazil|Brunei|Bulgaria|Burkina Faso|Burundi|Cambodia|Cameroon|Canada|Cape Verde|Central African Republic|Chad|Chile|China|Colombia|Comoros|Congo (Brazzaville)|Congo (Kinshasa)|Costa Rica|Croatia|Cuba|Cyprus|Czech Republic|Denmark|Djibouti|Dominica|Dominican Republic|Ecuador|Egypt|El Salvador|Equatorial Guinea|Eritrea|Estonia|Eswatini|Ethiopia|Fiji|Finland|France|Gabon|Gambia|Georgia|Germany|Ghana|Greece|Grenada|Guatemala|Guinea|Guinea-Bissau|Guyana|Haiti|Honduras|Hong Kong|Hungary|Iceland|India|Indonesia|Iran|Iraq|Ireland|Israel|Italy|Ivory Coast|Jamaica|Japan|Jordan|Kazakhstan|Kenya|Kiribati|Kosovo|Kuwait|Kyrgyzstan|Laos|Latvia|Lebanon|Lesotho|Liberia|Libya|Liechtenstein|Lithuania|Luxembourg|Madagascar|Malawi|Malaysia|Maldives|Mali|Malta|Marshall Islands|Mauritania|Mauritius|Mexico|Micronesia|Moldova|Monaco|Mongolia|Montenegro|Morocco|Mozambique|Myanmar|Namibia|Nauru|Nepal|Netherlands|New Zealand|Nicaragua|Niger|Nigeria|North Korea|North Macedonia|Norway|Oman|Pakistan|Palau|Palestine|Panama|Papua New Guinea|Paraguay|Peru|Philippines|Poland|Portugal|Puerto Rico|Qatar|Romania|Russia|Rwanda|Saint Kitts and Nevis|Saint Lucia|Saint Vincent and the Grenadines|Samoa|San Marino|Sao Tome and Principe|Saudi Arabia|Senegal|Serbia|Seychelles|Sierra Leone|Singapore|Slovakia|Slovenia|Solomon Islands|Somalia|South Africa|South Korea|South Sudan|Spain|Sri Lanka|Sudan|Suriname|Sweden|Switzerland|Syria|Taiwan|Tajikistan|Tanzania|Thailand|Timor-Leste|Togo|Tonga|Trinidad and Tobago|Tunisia|Turkey|Turkmenistan|Tuvalu|Uganda|Ukraine|United Arab Emirates|United Kingdom|Uruguay|Uzbekistan|Vanuatu|Vatican City|Venezuela|Vietnam|Yemen|Zambia|Zimbabwe";
var NEEDS_THE = /^(Bahamas|Central African|Comoros|Congo|Czech|Dominican|Gambia|Maldives|Marshall|Netherlands|Philippines|Seychelles|Solomon|United)/;
(function () {
  var list = $("homeCountry");
  list.add(new Option("Pick a country", "", true, true));
  list.add(new Option("United States", "the United States"));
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
    S.topic = topic;
    $("customStoryIdea").value = "";
    syncStory();
    hint.textContent = "We picked “" + storyName(topic) + "” for you. You can change it above.";
  } else if (words.length > 3) {
    hint.textContent = "No match yet. Tap the closest story above, or type your own idea below.";
  } else {
    hint.textContent = "";
  }
});

/* Make the book */
$("generateBtn").addEventListener("click", function () {
  S.name = $("childName").value.trim();
  S.family = familyChoice();
  S.parentNames = $("parentNames").value;
  S.siblings = nameList(["siblingDetails", "sibling2", "sibling3"].map(function (id) { return $(id).value; }));
  S.pet = $("petName").value;
  if (!S.name) { gotoStep("name"); $("nameError").classList.add("show"); return; }
  /* One book a day. One more only with the code Marv emails back. */
  if (booksLeftToday() <= 0) {
    refreshLimitUI();
    $("promoBox").hidden = false;
    $("promoBox").scrollIntoView({ behavior: "smooth", block: "center" });
    if (loadDaily().promo) $("promoInput").focus(); else $("emailMarvBtn").focus();
    return;
  }
  $("promoBox").hidden = true;
  $("makeError").classList.remove("show");
  showScreen("thinkingScreen");
  $("thinkingTitle").textContent = "Making " + S.name + "'s book…";
  $("progressFill").style.width = "0%";
  $("thinkingArt").innerHTML = ""; $("thinkingArt").classList.add("waiting");
  $("thinkingStatus").textContent = "Getting " + S.name + " ready for the story…";
  var family = familyList();
  buildBook(family);
  /* Wait for the real pictures, so the finished book opens with nothing missing. */
  var files = bookPages.map(function (p) { return p.img; }).filter(function (f, i, all) { return all.indexOf(f) === i; }), ready = 0;
  function tick(img) {
    ready += 1; $("progressFill").style.width = Math.round(ready / files.length * 100) + "%";
    waitPicture($("thinkingArt"), img && img.src);
    $("thinkingStatus").textContent = ready < files.length ? "Picture " + ready + " of " + files.length + " is ready…" : "Putting the pages in order…";
  }
  Promise.all(files.map(function (f) { return artImg(f).then(tick, function () { tick(); }); })).then(function () {
    return makeLivePages(bookPages, childPhoto(), family.map(function (p) { return p.face; }));
  }).then(function () {
    /* The book opens first. Saving it can fail without closing it. */
    currentPage = 1;
    buildOverview();
    showScreen("readerScreen");
    renderPage();
    var rec = loadDaily(), kept = false; rec.count += 1; saveDaily(rec);
    try { kept = saveCurrentBook(); renderShelf(); refreshLimitUI(); } catch (e) { console.error(e); }
    $("saveStatus").textContent = !kept ? "Download your book before you close this page. This device has no room to keep it in My Books."
      : childPhoto() || family.some(function (p) { return p.face; })
      ? "Download your book before you close this page. We don't keep your photos, so My Books saves it without them."
      : "Saved in My Books on the first page.";
    confetti();
  }).catch(function (e) {
    /* Never leave anyone waiting on a screen that cannot finish. */
    console.error(e);
    showScreen("wizardScreen"); gotoStep("more");
    $("makeError").classList.add("show");
  });
});
function confetti() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var box = document.createElement("div"), colors = ["#a3402c", "#2f7f8c", "#d9b45a", "#5b8a5a", "#7a5a8c"];
  box.className = "confetti";
  box.setAttribute("aria-hidden", "true");
  for (var i = 0; i < 40; i++) {
    var bit = document.createElement("i");
    bit.style.left = Math.random() * 100 + "%";
    bit.style.background = colors[i % colors.length];
    bit.style.animationDelay = Math.random() * 0.6 + "s";
    box.appendChild(bit);
  }
  document.body.appendChild(box);
  setTimeout(function () { box.remove(); }, 3600);
}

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
    $("storyText").textContent = p.people ? "" : keepLastTwo(p.text);
  }
  /* The QR code is a real image file (qr-book.png) sitting in
     the page — it always shows, no script or CDN needed. */
  $("qrBox").style.display = p.qr ? "flex" : "none";
  $("nextBtn").textContent = currentPage === bookPages.length ? "Read it again" : "Next";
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
function showArt(frame, p, alt, small) {
  frame.innerHTML = "";
  var img = document.createElement("img");
  waitFor(img, frame);
  if (liveUrl(p)) { img.dataset.square = "1"; img.src = liveUrl(p); } else artImg(p.img, small).then(function (done) { if (done.focusOn) img.style.objectPosition = done.focusOn.x * 100 + "% " + done.focusOn.y * 100 + "%"; img.src = done.src; }, function () { img.dispatchEvent(new Event("error")); }); img.alt = p.people ? "My Family: " + p.people.filter(Boolean).join(", ") : alt;
  if (p.view) img.className = ["close-up", "close-up mirrored", "turned"][p.view - 1];
  frame.appendChild(img);
}
function fillPageMenu() {
  $("onePage").innerHTML = bookPages.map(function (p, i) {
    var label = String((p.cover ? "Cover" : (p.blocks || p.people ? p.title : p.text)) || "");
    if (label.length > 38) label = label.slice(0, 36).trim() + "…";
    return '<option value="' + i + '">Page ' + (i + 1) + ": " + esc(label) + "</option>";
  }).join("");
}
function buildOverview() {
  buildDots();
  fillPageMenu();
  var grid = $("overviewGrid");
  grid.innerHTML = "";
  grid.classList.remove("show"); $("overviewBtn").setAttribute("aria-pressed", "false");
  bookPages.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "thumb";
    b.innerHTML = '<span class="thumb-art"></span><span class="thumb-label">Page ' + (i + 1) + (p.blocks ? " — " + esc(p.title) : "") + "</span>";
    showArt(b.firstChild, p, "", 480);
    b.addEventListener("click", function () {
      currentPage = i + 1; renderPage();
      window.scrollTo(0, 0);
    });
    grid.appendChild(b);
  });
}
/* Back and Next always do something: Back on the cover goes home, and Next on the last page starts over. */
function goHome() { renderShelf(); showScreen("welcomeScreen"); }
$("prevBtn").addEventListener("click", function () { if (currentPage > 1) { currentPage--; renderPage(); } else goHome(); });
$("nextBtn").addEventListener("click", function () { currentPage = currentPage < bookPages.length ? currentPage + 1 : 1; renderPage(); });
$("menuBtn").addEventListener("click", goHome);
$("homeBtn").addEventListener("click", goHome);

/* ================= A LOOK INSIDE =================
   "When Grandma Forgets", made by the same code as every other book, so the
   first page always shows what families really get. It is never saved. */
var samplePages = [];
var CAST_SHEETS = [["indian", "Indian"], ["ghanaian", "Ghanaian"], ["brazilian", "Brazilian"], ["korean", "Korean"], ["puerto-rican", "Puerto Rican"], ["black-american", "Black American"], ["ecuadorian", "Ecuadorian"], ["japanese", "Japanese"], ["haitian", "Haitian"], ["spanish", "Spanish"], ["filipino", "Filipino"], ["nigerian", "Nigerian"], ["guatemalan", "Guatemalan"], ["chinese", "Chinese"], ["zimbabwean", "Zimbabwean"], ["mexican", "Mexican"], ["vietnamese", "Vietnamese"], ["ethiopian", "Ethiopian"]];
function makeSample() {
  var mine = JSON.stringify(S), typed = ["elderName", "customStoryIdea", "homeCountry"].map(function (id) { return $(id).value; });
  $("customStoryIdea").value = ""; $("homeCountry").value = "";
  S.name = "Sam"; S.gender = "boy"; S.star = "boy"; S.look = "boy-blond"; S.age = "preschool";
  S.mode = "likeness"; S.topic = "memory-loss"; S.pet = ""; S.siblings = ""; S.roots = []; S.parentNames = ""; S.family = "mom-dad";
  $("elderName").value = "Grandma";
  buildBook();
  samplePages = bookPages;
  bookPages = [];
  ["elderName", "customStoryIdea", "homeCountry"].forEach(function (id, i) { $(id).value = typed[i]; });
  S = JSON.parse(mine);
}
function startPage() {
  makeSample();
  $("sampleStrip").innerHTML = [0, 1, 2, 4, 9, 10, 11, 15].map(function (i) {
    var p = samplePages[i];
    return '<button type="button" class="leaf" data-page="' + i + '"><span class="leaf-art"></span><span class="leaf-words">' + esc(keepLastTwo(p.cover ? p.title : p.text)) + "</span></button>";
  }).join("");
  $("sampleStrip").querySelectorAll(".leaf").forEach(function (b) { showArt(b.firstChild, samplePages[+b.dataset.page], "", 480); });
  $("castStrip").innerHTML = CAST_SHEETS.map(function (c) {
    return '<figure><img src="' + pic("assets/sheets/" + c[0] + ".jpg") + '" width="960" height="640" loading="lazy" alt="Seven ' + c[1] + ' children, ages 2 to 8" /><figcaption>' + c[1] + "</figcaption></figure>";
  }).join("");
  showScreen("welcomeScreen");
}
function openSample(page) {
  makeSample();
  bookPages = samplePages;
  S.name = "Sam";
  currentPage = page; buildOverview(); showScreen("readerScreen"); renderPage();
  $("saveStatus").textContent = "This is Sam's book. Tap Home to make your own.";
}
$("sampleStrip").addEventListener("click", function (e) { var b = e.target.closest(".leaf"); if (b) openSample(+b.dataset.page + 1); });
$("sampleBtn").addEventListener("click", function () { openSample(1); });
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
  if (!$("readerScreen").classList.contains("active") || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector("dialog[open]")) return;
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
