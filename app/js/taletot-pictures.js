/* TaleTot: the children, the painted places, and the picker that chooses a picture.
   Every page picture is put together in the browser from three kinds of paintings:
   a place (assets/places), a child in one of ten poses (assets/cast), and the
   grown-ups who match that child (assets/family). So a child is the same child on
   every page, and the grown-ups always match the family the parent chose. */
"use strict";

function $(id) { return document.getElementById(id); }

/* ================= THE CHILDREN =================
   moms, dads, grandma, grandpa and friend are files in assets/family. */
var STARS = [
  { id: "girl-red", girl: true, name: "Bright red curly hair", moms: ["fam1-3", "fam7-3"], dads: ["fam1-4", "fam7-4"], grandma: "fam1-5", grandpa: "fam7-6", friend: "cast/boy-blond-wave" },
  { id: "girl-long-blond", girl: true, name: "Long wavy blond hair", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/boy-long-blond-wave" },
  { id: "girl-straight-blond", girl: true, name: "Blond hair with bangs", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/boy-blond-wave" },
  { id: "girl-long-red", girl: true, name: "Long wavy red hair", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/boy-blond-wave" },
  { id: "boy-long-blond", girl: false, name: "Longer straight blond hair", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/girl-long-blond-wave" },
  { id: "boy-curly-blond", girl: false, name: "Sandy blond curly hair", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/girl-polish-wave" },
  { id: "girl-haitian", girl: true, name: "Big black curly puff", moms: ["haitian-a-3", "fam2-3"], dads: ["haitian-a-4", "fam2-4"], grandma: "haitian-a-5", grandpa: "haitian-a-6", friend: "cast/boy-black-wave" },
  { id: "girl-chinese", girl: true, name: "Short black hair, bangs", moms: ["chinese-a-3", "chinese-a-2"], dads: ["chinese-a-4", "fam3-4"], grandma: "chinese-a-5", grandpa: "chinese-a-6", friend: "cast/boy-chinese-wave" },
  { id: "girl-mexican", girl: true, name: "Long dark brown hair", moms: ["puerto-rican-a-3", "fam5-3"], dads: ["fam5-4", "mexican-a-2"], grandma: "mexican-a-5", grandpa: "mexican-a-6", friend: "cast/boy-salvadoran-wave" },
  { id: "boy-blond", girl: false, name: "Short, light blond hair", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/girl-red-wave" },
  { id: "boy-black", girl: false, name: "Short hair, black locs", moms: ["black-american-a-3", "fam2-3"], dads: ["black-american-a-4", "black-american-a-2"], grandma: "black-american-a-5", grandpa: "black-american-a-6", friend: "cast/girl-haitian-wave" },
  { id: "boy-indian", girl: false, name: "Short wavy black hair", moms: ["indian-a-3", "fam4-3"], dads: ["indian-a-4", "indian-a-2"], grandma: "indian-a-5", grandpa: "indian-a-6", friend: "cast/girl-bangladeshi-wave" },
  { id: "boy-chinese", girl: false, name: "Short, soft black hair", moms: ["chinese-a-3", "chinese-a-2"], dads: ["chinese-a-4", "fam3-4"], grandma: "chinese-a-5", grandpa: "chinese-a-6", friend: "cast/girl-chinese-wave" },
  { id: "girl-albanian", girl: true, name: "Long wavy brown hair", moms: ["spanish-a-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "spanish-a-5", grandpa: "fam7-6", friend: "cast/boy-blond-wave" },
  { id: "girl-native-american", girl: true, name: "Long brown hair, braids", moms: ["filipino-a-3", "spanish-a-3"], dads: ["fam5-4", "fam4-4"], grandma: "filipino-a-5", grandpa: "mexican-a-6", friend: "cast/boy-native-american-wave" },
  { id: "boy-native-american", girl: false, name: "Wavy dark brown hair", moms: ["filipino-a-3", "spanish-a-3"], dads: ["fam5-4", "fam4-4"], grandma: "filipino-a-5", grandpa: "mexican-a-6", friend: "cast/girl-native-american-wave" },
  { id: "girl-arab", girl: true, name: "Wavy light brown hair", moms: ["spanish-a-3", "fam6-3"], dads: ["fam6-4", "spanish-a-4"], grandma: "fam6-5", grandpa: "fam6-6", friend: "cast/boy-arab-wave" },
  { id: "boy-arab", girl: false, name: "Dark brown curly hair", moms: ["spanish-a-3", "fam6-3"], dads: ["fam6-4", "spanish-a-4"], grandma: "fam6-5", grandpa: "fam6-6", friend: "cast/girl-arab-wave" },
  { id: "girl-dominican", girl: true, name: "Two big curly puffs", moms: ["puerto-rican-a-3", "brazilian-a-3"], dads: ["brazilian-a-4", "haitian-a-4"], grandma: "puerto-rican-a-5", grandpa: "brazilian-a-6", friend: "cast/boy-dominican-wave" },
  { id: "boy-dominican", girl: false, name: "Short brown curly hair", moms: ["puerto-rican-a-3", "brazilian-a-3"], dads: ["brazilian-a-4", "haitian-a-4"], grandma: "puerto-rican-a-5", grandpa: "brazilian-a-6", friend: "cast/girl-dominican-wave" },
  { id: "boy-salvadoran", girl: false, name: "Short dark brown hair", moms: ["filipino-a-3", "puerto-rican-a-3"], dads: ["mexican-a-2", "fam5-4"], grandma: "filipino-a-5", grandpa: "mexican-a-6", friend: "cast/girl-mexican-wave" },
  { id: "girl-thai", girl: true, name: "Dark brown hair, bangs", moms: ["filipino-a-3", "chinese-a-2"], dads: ["vietnamese-a-4", "mexican-a-2"], grandma: "filipino-a-5", grandpa: "vietnamese-a-6", friend: "cast/boy-indonesian-wave" },
  { id: "boy-indonesian", girl: false, name: "Short, neat dark hair", moms: ["filipino-a-3", "chinese-a-2"], dads: ["vietnamese-a-4", "mexican-a-2"], grandma: "filipino-a-5", grandpa: "vietnamese-a-6", friend: "cast/girl-thai-wave" },
  { id: "girl-bangladeshi", girl: true, name: "Long wavy dark hair", moms: ["indian-a-3", "fam4-3"], dads: ["indian-a-4", "indian-a-2"], grandma: "indian-a-5", grandpa: "indian-a-6", friend: "cast/boy-indian-wave" },
  { id: "boy-italian", girl: false, name: "Light brown curly hair", moms: ["spanish-a-3", "fam1-3"], dads: ["fam7-4", "spanish-a-4"], grandma: "fam6-5", grandpa: "spanish-a-6", friend: "cast/girl-albanian-wave" },
  { id: "girl-polish", girl: true, name: "Blond hair in braids", moms: ["fam7-3", "fam1-3"], dads: ["fam7-4", "fam1-4"], grandma: "fam7-5", grandpa: "fam7-6", friend: "cast/boy-blond-wave" },
  { id: "girl-somali", girl: true, name: "Curls with a headband", moms: ["black-american-a-3", "zimbabwean-a-3"], dads: ["ethiopian-a-4", "haitian-a-4"], grandma: "black-american-a-5", grandpa: "haitian-a-6", friend: "cast/boy-kenyan-wave" },
  { id: "boy-kenyan", girl: false, name: "Very short black hair", moms: ["zimbabwean-a-3", "fam2-3"], dads: ["haitian-a-4", "ethiopian-a-4"], grandma: "black-american-a-5", grandpa: "haitian-a-6", friend: "cast/girl-somali-wave" }
];
var ANIMALS = [
  { id: "bunny", name: "Bunny", friend: "cast/bear-wave" },
  { id: "bear", name: "Bear", friend: "cast/bunny-wave" },
  { id: "owl", name: "Owl", friend: "cast/bunny-wave" }
];
/* ================= THE REST OF THE FAMILY =================
   Everyone a parent can pick, one by one. Each is a standing picture in
   assets/family and a small face in assets/faces. */
var PEOPLE = {
  mom: "fam1-3 fam2-3 fam3-3 fam4-3 fam5-3 fam6-3 fam7-3 black-american-a-3 brazilian-a-3 chinese-a-3 ecuadorian-a-3 ethiopian-a-3 filipino-a-3 ghanaian-a-3 guatemalan-a-3 haitian-a-3 indian-a-3 japanese-a-3 korean-a-3 mexican-a-3 nigerian-a-3 puerto-rican-a-3 spanish-a-3 vietnamese-a-3 zimbabwean-a-3 chinese-a-2".split(" "),
  dad: "fam1-4 fam2-4 fam3-4 fam4-4 fam5-4 fam6-4 fam7-4 black-american-a-4 brazilian-a-4 chinese-a-4 ecuadorian-a-4 ethiopian-a-4 filipino-a-4 ghanaian-a-4 guatemalan-a-4 haitian-a-4 indian-a-4 japanese-a-4 korean-a-4 mexican-a-4 nigerian-a-4 puerto-rican-a-4 spanish-a-4 vietnamese-a-4 zimbabwean-a-4 black-american-a-2 indian-a-2 mexican-a-2".split(" "),
  grandma: "fam1-5 fam2-5 fam3-5 fam4-5 fam5-5 fam6-5 fam7-5 black-american-a-5 brazilian-a-5 chinese-a-5 ecuadorian-a-5 ethiopian-a-5 filipino-a-5 ghanaian-a-5 guatemalan-a-5 haitian-a-5 indian-a-5 japanese-a-5 korean-a-5 mexican-a-5 nigerian-a-5 puerto-rican-a-5 spanish-a-5 vietnamese-a-5 zimbabwean-a-5".split(" "),
  grandpa: "fam2-6 fam3-6 fam4-6 fam5-6 fam6-6 fam7-6 black-american-a-6 brazilian-a-6 chinese-a-6 ecuadorian-a-6 ethiopian-a-6 filipino-a-6 guatemalan-a-6 haitian-a-6 indian-a-6 japanese-a-6 korean-a-6 mexican-a-6 nigerian-a-6 puerto-rican-a-6 spanish-a-6 vietnamese-a-6 zimbabwean-a-6".split(" "),
  kid: "fam1-1 fam1-2 fam2-1 fam2-2 fam3-1 fam3-2 fam4-1 fam4-2 fam5-1 fam5-2 fam6-1 fam6-2 fam7-1 fam7-2 black-american-k-1 black-american-k-2 black-american-k-3 black-american-k-4 black-american-k-5 black-american-k-6 black-american-k-7 brazilian-k-1 brazilian-k-2 brazilian-k-3 brazilian-k-4 brazilian-k-5 brazilian-k-6 brazilian-k-7 chinese-k-1 chinese-k-2 chinese-k-3 chinese-k-4 chinese-k-5 chinese-k-6 chinese-k-7 ecuadorian-k-1 ecuadorian-k-2 ecuadorian-k-3 ecuadorian-k-4 ecuadorian-k-5 ecuadorian-k-6 ecuadorian-k-7 ethiopian-k-1 ethiopian-k-2 ethiopian-k-3 ethiopian-k-4 ethiopian-k-5 ethiopian-k-6 filipino-k-1 filipino-k-2 filipino-k-3 filipino-k-4 filipino-k-5 filipino-k-6 filipino-k-7 ghanaian-k-1 ghanaian-k-2 ghanaian-k-3 ghanaian-k-4 ghanaian-k-5 ghanaian-k-7 guatemalan-k-1 guatemalan-k-2 guatemalan-k-3 guatemalan-k-4 guatemalan-k-5 guatemalan-k-6 guatemalan-k-7 haitian-k-1 haitian-k-2 haitian-k-3 haitian-k-4 haitian-k-5 haitian-k-6 haitian-k-7 indian-k-1 indian-k-2 indian-k-3 indian-k-4 indian-k-5 indian-k-6 indian-k-7 japanese-k-1 japanese-k-2 japanese-k-3 japanese-k-4 japanese-k-5 japanese-k-6 japanese-k-7 korean-k-1 korean-k-2 korean-k-3 korean-k-4 korean-k-5 korean-k-6 korean-k-7 mexican-k-1 mexican-k-2 mexican-k-3 mexican-k-4 mexican-k-5 mexican-k-6 mexican-k-7 nigerian-k-1 nigerian-k-2 nigerian-k-3 nigerian-k-4 nigerian-k-5 nigerian-k-6 nigerian-k-7 puerto-rican-k-1 puerto-rican-k-2 puerto-rican-k-3 puerto-rican-k-4 puerto-rican-k-5 puerto-rican-k-6 puerto-rican-k-7 spanish-k-2 spanish-k-3 spanish-k-5 spanish-k-6 spanish-k-7 vietnamese-k-1 vietnamese-k-2 vietnamese-k-3 vietnamese-k-4 vietnamese-k-6 vietnamese-k-7 zimbabwean-k-1 zimbabwean-k-2 zimbabwean-k-3 zimbabwean-k-4 zimbabwean-k-5 zimbabwean-k-6 zimbabwean-k-7".split(" ")
};

/* Every background in the cast, as a word, with the girl and the boy whose faces
   stand for it. "wide" words cover many countries, so they are only in the family lists. */
var GROUPS = [
  ["black-american", "African American", 4, 5], ["brazilian", "Brazilian", 4, 5], ["chinese", "Chinese", 4, 5], ["ecuadorian", "Ecuadorian", 5, 4],
  ["ethiopian", "Ethiopian", 4, 5], ["filipino", "Filipino", 5, 4], ["ghanaian", "Ghanaian", 4, 5], ["guatemalan", "Guatemalan", 4, 5],
  ["haitian", "Haitian", 5, 4], ["indian", "Indian", 5, 4], ["japanese", "Japanese", 5, 4], ["korean", "Korean", 4, 5], ["mexican", "Mexican", 5, 4],
  ["nigerian", "Nigerian", 5, 4], ["puerto-rican", "Puerto Rican", 4, 5], ["spanish", "Spanish", 5, 2], ["vietnamese", "Vietnamese", 4, 3],
  ["zimbabwean", "Zimbabwean", 5, 4], ["fam1", "Red hair", 2, 1], ["fam7", "Blond or brown hair", 1, 2], ["fam6", "Middle Eastern", 1, 2],
  ["fam2", "Black", 1, 2, "wide"], ["fam3", "East Asian", 2, 1, "wide"], ["fam4", "South Asian", 1, 2, "wide"], ["fam5", "Latino", 2, 1, "wide"]
].map(function (g) {
  var file = g[0] + (/^fam/.test(g[0]) ? "-" : "-k-");
  return { id: g[0], word: g[1], girl: file + g[2], boy: file + g[3], wide: !!g[4] };
}).sort(function (a, b) { return a.word < b.word ? -1 : 1; });
/* Every look a parent can pick, from A to Z: wide ones such as Asian, and single
   backgrounds. The last part is the short way to say it, when that differs. */
var LIST_ONLY = { African: ["somali-girl", "kenyan-boy"], Asian: ["chinese-k-4", "indian-k-4"], Latino: ["dominican-girl", "salvadoran-boy"], White: ["polish-girl", "italian-boy"], Irish: ["fam1-2", "fam1-1"], Jamaican: ["fam2-1", "fam2-2"], Pakistani: ["fam4-1", "fam4-2"], Colombian: ["fam5-2", "fam5-1"], Lebanese: ["fam6-1", "fam6-2"], German: ["fam7-1", "fam7-2"] };
var ROOTS = ("African|African American|Albanian|American Indian / Native American=Native American|Arab|Armenian|Asian|Bangladeshi|Black|Brazilian|Cambodian|Chinese|Colombian|Cuban|Dominican|Ecuadorian|Egyptian|"
  + "Ethiopian|Filipino|French|German|Ghanaian|Greek|Guatemalan|Haitian|Hispanic / Latino=Latino|Indian|Indonesian|Iranian / Persian=Iranian|Irish|Israeli|Italian|Jamaican|Japanese|Jewish|Kenyan|Korean|Lebanese|Mexican|Middle Eastern|"
  + "Moroccan|Nigerian|Pakistani|Palestinian|Peruvian|Polish|Portuguese|Puerto Rican|Romanian|Russian|Salvadoran|Serbian|Somali|South African|Spanish|Syrian|Thai|Turkish|Ukrainian|Vietnamese|White|Zimbabwean")
  .split("|").map(function (t) {
    var p = t.split("="), cover = p[1] || p[0], group = GROUPS.filter(function (g) { return g.word === p[0]; })[0] || null, file = cover.toLowerCase().replace(/ /g, "-");
    /* The girl and the boy on the list. A group's children are in the family lists too. */
    var pair = group ? [group.girl, group.boy] : LIST_ONLY[cover] || [file + "-girl", file + "-boy"];
    return { word: p[0], cover: cover, group: group, girl: pair[0], boy: pair[1] };
  });
function groupOf(id) { return id.replace(/(-[ak])?-\d$/, ""); }

var ROLES = ["mom", "dad", "grandma", "grandpa", "kid"];
/* The same child, as painted on the cast sheets. Nobody is their own brother or sister. */
var ON_SHEET = { "girl-red": "fam1-2", "girl-haitian": "haitian-k-5", "girl-chinese": "chinese-k-4", "girl-mexican": "mexican-k-5", "boy-blond": "fam7-2", "boy-black": "black-american-k-5", "boy-indian": "indian-k-4", "boy-chinese": "chinese-k-5", "girl-albanian": "albanian-girl", "girl-native-american": "native-american-girl", "boy-native-american": "native-american-boy", "girl-arab": "arab-girl", "boy-arab": "arab-boy", "girl-dominican": "dominican-girl", "boy-dominican": "dominican-boy", "boy-salvadoran": "salvadoran-boy", "girl-thai": "thai-girl", "boy-indonesian": "indonesian-boy", "girl-bangladeshi": "bangladeshi-girl", "boy-italian": "italian-boy", "girl-polish": "polish-girl", "girl-somali": "somali-girl", "boy-kenyan": "kenyan-boy", "girl-long-blond": "girl-long-blond", "girl-straight-blond": "girl-straight-blond", "girl-long-red": "girl-long-red", "boy-long-blond": "boy-long-blond", "boy-curly-blond": "boy-curly-blond" };
/* Backgrounds that share story children. A parent sees the children from their group
   first, and always chooses. Families vary, so Israeli and Jewish are in two groups. */
var LOOKS = [
  { stars: "girl-haitian boy-black girl-somali boy-kenyan", words: "African|African American|Black|Ethiopian|Ghanaian|Haitian|Jamaican|Kenyan|Nigerian|Somali|South African|Zimbabwean" },
  { stars: "girl-mexican girl-dominican boy-dominican boy-salvadoran", words: "Brazilian|Colombian|Cuban|Dominican|Ecuadorian|Guatemalan|Hispanic / Latino|Mexican|Peruvian|Puerto Rican|Salvadoran" },
  { stars: "girl-chinese boy-chinese", words: "Asian|Chinese|Japanese|Korean" },
  { stars: "boy-indian girl-bangladeshi", words: "Asian|Bangladeshi|Indian|Pakistani" },
  { stars: "girl-thai boy-indonesian", words: "Asian|Cambodian|Filipino|Indonesian|Thai|Vietnamese" },
  { stars: "girl-arab boy-arab", words: "Arab|Armenian|Egyptian|Iranian / Persian|Israeli|Jewish|Lebanese|Middle Eastern|Moroccan|Palestinian|Syrian|Turkish" },
  { stars: "girl-albanian boy-italian boy-curly-blond", words: "Albanian|Greek|Israeli|Italian|Jewish|Portuguese|Romanian|Serbian|Spanish|White" },
  { stars: "girl-red boy-blond girl-polish girl-long-blond girl-straight-blond girl-long-red boy-long-blond boy-curly-blond", words: "French|German|Irish|Polish|Russian|Ukrainian|White" },
  { stars: "girl-native-american boy-native-american", words: "American Indian / Native American" }
].map(function (l) { return { stars: l.stars.split(" "), words: l.words.split("|") }; });
function starFits(root, id) { return LOOKS.some(function (l) { return l.words.indexOf(root.word) >= 0 && l.stars.indexOf(id) >= 0; }); }
/* A picked family travels in a picture's address as p:mom=fam1-3,dad=fam1-4,kid=fam1-1 */
function familyKey(picks) {
  return "p:" + ROLES.map(function (r) { return (picks[r] || []).map(function (id) { return r + "=" + id; }).join(","); }).filter(Boolean).join(",");
}
function readFamily(text) {
  var f = { mom: [], dad: [], grandma: [], grandpa: [], kid: [] };
  if (!/^p:/.test(text || "")) return null;
  text.slice(2).split(",").forEach(function (t) { var m = t.split("="); if (f[m[0]] && PEOPLE[m[0]].indexOf(m[1]) >= 0) f[m[0]].push(m[1]); });
  return f;
}
function kidById(id) { return STARS.concat(ANIMALS).filter(function (k) { return k.id === id; })[0] || STARS[0]; }
function isAnimal(id) { return ANIMALS.some(function (a) { return a.id === id; }); }

/* ================= THE SCENES =================
   Sizes are in a 1536 x 1024 painting. Each scene is:
   place, "-" in front mirrors it; pose; x of the child; who stands beside them
   (one, both, friend); and things as [file, x, floor, height]. */
var SCENES = {
  "play-blocks":   { place: "living", pose: "build", things: [["train", 1010, 930, 120]] },
  "blocks-table":  { place: "-classroom", pose: "build", things: [["basket", 480, 850, 210]] },
  "tidy-bin":      { place: "-living", pose: "wave", x: 680, things: [["basket", 960, 930, 240], ["ball", 480, 930, 100]] },
  "teddy":         { place: "bedroom", pose: "calm", x: 690, things: [["teddy", 930, 930, 215]] },
  "proud-star":    { place: "porch", pose: "jump" },
  "calm-breath":   { place: "park", pose: "calm" },
  "feelings":      { place: "living", pose: "upset", x: 640, beside: "one" },
  "feelings-pout": { place: "-porch", pose: "sad" },
  "plate-veg":     { place: "kitchen", pose: "eat", x: 640, beside: "one" },
  "apple":         { place: "-kitchen", pose: "eat" },
  "food-unsure":   { place: "kitchen", pose: "upset", x: 640, beside: "one" },
  "food-taste":    { place: "-kitchen", pose: "eat", x: 860, beside: "one" },
  "brush-teeth":   { place: "bathroom", pose: "brush" },
  "teeth-done":    { place: "-bathroom", pose: "pajamas" },
  "bath":          { place: "bathroom", pose: "pajamas", x: 620, beside: "one" },
  "pajamas":       { place: "-bedroom", pose: "pajamas", x: 850 },
  "bed-moon":      { place: "bedroom", pose: "sleep", x: 720 },
  "sleep-tight":   { place: "-bedroom", pose: "sleep", x: 760, things: [["teddy", 1130, 950, 170]] },
  "tucked-in":     { place: "bedroom", pose: "sleep", x: 640, beside: "one" },
  "dance-clean":   { place: "living", pose: "jump", x: 700, things: [["basket", 1010, 930, 220]] },
  "store-toy":     { place: "shop", pose: "upset", x: 840, things: [["teddy", 1080, 920, 190]] },
  "store-cart":    { place: "shop", pose: "wave", x: 640, things: [["cart", 880, 950, 330]] },
  "puzzle":        { place: "classroom", pose: "wave", x: 690, things: [["puzzle", 980, 950, 170]] },
  "school-desk":   { place: "classroom", pose: "read" },
  "tie-shoes":     { place: "porch", pose: "calm", x: 700, things: [["shoes", 960, 950, 130]] },
  "door-wave":     { place: "porch", pose: "wave", x: 700, things: [["backpack", 930, 940, 190]] },
  "rainbow-wave":  { place: "park", pose: "wave" },
  "bubbles":       { place: "-park", pose: "jump" },
  "ball":          { place: "park", pose: "jump", x: 620, beside: "friend", things: [["ball", 780, 950, 110]] },
  "swing":         { place: "-park", pose: "wave", x: 900 },
  "friends":       { place: "-porch", pose: "wave", x: 640, beside: "friend" },
  "listening":     { place: "-living", pose: "calm", x: 640, beside: "one" },
  "tower-fall":    { place: "living", pose: "upset", x: 690, things: [["blocks", 930, 960, 200]] },
  "parents-hug":   { place: "living", pose: "wave", beside: "both" },
  "highfive":      { place: "park", pose: "jump", x: 620, beside: "one" },
  "read-chair":    { place: "-living", pose: "read", x: 660, beside: "one" },
  "dentist-hello": { place: "dentist", pose: "wave", x: 830, beside: "dentist" },
  "dentist-room":  { place: "dentist", pose: "wave", x: 300, seated: true },
  "dentist-breath": { place: "-dentist", pose: "calm", x: 1236, seated: true },
  "dentist-count": { place: "-dentist", pose: "calm", x: 1236, beside: "dentist", seated: true },
  "dentist-done":  { place: "dentist", pose: "jump", x: 880 },
  "baby-song":     { place: "-living", pose: "calm", x: 640 },
  "goodbye":       { place: "-porch", pose: "wave" },
  "face":          { place: "park", pose: "wave", close: true },
  "cover-park":    { place: "park", pose: "jump", big: true },
  "cover-living":  { place: "living", pose: "wave", big: true },
  "cover-bedroom": { place: "bedroom", pose: "pajamas", x: 690, big: true, things: [["teddy", 960, 950, 220]] },
  "cover-kitchen": { place: "kitchen", pose: "wave", big: true },
  "cover-shop":    { place: "shop", pose: "wave", big: true },
  "cover-porch":   { place: "porch", pose: "wave", big: true },
  "cover-classroom": { place: "classroom", pose: "wave", big: true },
  "cover-bathroom": { place: "bathroom", pose: "brush", big: true },
  "cover-dentist": { place: "dentist", pose: "wave", x: 900, big: true },
  "cover-elder":   { place: "living", pose: "wave", x: 640, beside: "one" }
};
/* Every scene can be painted a second way, seen from the other side of the room. */
Object.keys(SCENES).forEach(function (k) {
  var s = SCENES[k], twin = {};
  Object.keys(s).forEach(function (p) { twin[p] = s[p]; });
  twin.place = s.place[0] === "-" ? s.place.slice(1) : "-" + s.place;
  if (s.seated) twin.x = 1536 - s.x;
  twin.twin = true;
  SCENES[k + "-2"] = twin;
});
/* A story page names its own scene: "place.pose.who.things", such as "-living.sad.parents.blocks+ball".
   place   a picture in assets/places; "-" in front mirrors it.
   pose    what the child in the book is doing.
   who     parents (everyone who brings the child up), parent or parent2 (one of them, in turn), both (the whole
           family), one (a parent, or the grandparent who forgets), friend, friend:sad (a friend in that pose), teacher.
   things  up to two, joined with "+". */
var THING_SIZES = { train: 120, basket: 230, ball: 105, teddy: 205, cart: 330, puzzle: 170, shoes: 125, backpack: 185, blocks: 190, baby: 290, tablet: 260 };
function sceneOf(name) {
  if (SCENES[name] || !/^-?[a-z]+\.[a-z]+\./.test(name || "")) return SCENES[name];
  var p = name.split("."), who = (p[2] || "").split(":"), things = p[3] ? p[3].split("+") : [], flip = p[0][0] === "-";
  var s = { place: p[0], pose: p[1], spec: true }, spots;
  if (/^(parents|both)$/.test(who[0])) { s.x = 768; spots = [1200, 330]; }
  else if (who[0]) { s.x = 640; spots = p[1] === "eat" || /^(build|read|eat)$/.test(who[1]) ? [330, 1230] : [370, 1190]; }
  else { s.x = things.length === 1 ? 690 : things.length ? 750 : 768; spots = [things.length > 1 ? 1030 : 975, 460]; }
  if (who[0]) s.beside = who[0];
  if (who[1]) s.friendPose = who[1];
  s.things = things.map(function (t, i) { return [t, flip ? ART_W - spots[i] : spots[i], t === "baby" ? 965 : 945, THING_SIZES[t]]; });
  if (flip) s.x = ART_W - s.x;
  return (SCENES[name] = s);
}
var COVER_FOR = {
  "habits-bedtime": "cover-bedroom", "habits-food": "cover-kitchen", "screen-time": "cover-living", "manners-tidy": "cover-living",
  "control-store-toy": "cover-shop", "school-try": "cover-porch", "memory-loss": "cover-elder", "new-baby": "cover-living",
  "dentist": "cover-dentist", "first-day": "cover-porch", "school-focus": "cover-classroom", "manners-please": "cover-kitchen"
};

/* A picture's address says all that is needed to paint it again, so a book on the
   My Books shelf opens with the same pictures: art:scene|child|family|extra
   extra: e grandma who forgets, E grandpa who forgets, n new baby, s tablet. */
function artKey(scene, kid, family, extra) { return "art:" + [scene, kid, family || "mom-dad", extra || ""].join("|"); }
function readArt(path) {
  if (path.slice(0, 4) === "art:") { var p = path.slice(4).split("|"); return { scene: p[0], kid: p[1], family: p[2], extra: p[3] || "" }; }
  /* Books saved before version 4 name an old picture file. Show the same moment, newly painted. */
  var m = /scene-([a-z-]+?)(-girl)?(-light)?\.jpg$/.exec(path), animal = /scene-(bunny|bear|owl)-([a-z]+)/.exec(path);
  if (animal) return { scene: { read: "read-chair", sleep: "teddy", ball: "ball", brush: "brush-teeth", carrot: "plate-veg", desk: "school-desk", school: "school-desk", class: "school-desk", friends: "friends", share: "friends", teddy: "teddy" }[animal[2]] || "play-blocks", kid: animal[1], family: "mom-dad", extra: "" };
  if (m) return { scene: SCENES[m[1]] ? m[1] : "goodbye", kid: (m[2] ? "girl-" : "boy-") + (m[3] ? (m[2] ? "red" : "blond") : (m[2] ? "haitian" : "black")), family: "mom-dad", extra: "" };
  if (/cover-child-/.test(path)) return { scene: "cover-park", kid: "girl-red", family: "mom-dad", extra: "" };
  return null;
}

/* ================= PAINTING A SCENE ================= */
var ART_W = 1536, ART_H = 1024;
var fileCache = {}, artCache = {};
function rawImg(path) {
  if (!fileCache[path]) fileCache[path] = new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); };
    img.onerror = function () { delete fileCache[path]; reject(new Error("Picture did not load: " + path)); };
    img.src = pic(path);
  });
  return fileCache[path];
}
function grownUps(a, scene) {
  var k = kidById(a.kid), home = /^parent/.test(scene.beside), second = scene.spec ? scene.beside === "parent2" : /^(feelings|bath|read-chair|highfive|food-taste)/.test(a.scene);
  if (!scene.beside) return [];
  if (scene.beside === "dentist") return [{ file: "family/" + (/count/.test(a.scene) ? "dentist-man" : "dentist-woman") }];
  var picked = isAnimal(a.kid) ? null : readFamily(a.family);
  if (scene.beside === "friend") return [{ file: friendOf(k, picked, scene.friendPose) }];
  if (scene.beside === "teacher") return [isAnimal(a.kid) ? { file: friendOf(k, null), scale: 1.38 } : { file: teacherOf(k, picked) }];
  if (isAnimal(a.kid)) return (/^(both|parents)$/.test(scene.beside) && !/single|grandparent/.test(a.family) ? ["calm", "wave"] : ["calm"]).map(function (p) { return { file: "cast/" + a.kid + "-" + p, scale: 1.38 }; });
  if (picked) return pickedGrownUps(a, scene, k, picked, home, second);
  if (a.extra === "e" && !home) return [{ file: "family/" + k.grandma }];
  if (a.extra === "E" && !home) return [{ file: "family/" + k.grandpa }];
  var all = { "mom-dad": [k.moms[0], k.dads[0]], "single-mom": [k.moms[0]], "single-dad": [k.dads[0]], "two-moms": k.moms, "two-dads": k.dads, "grandparent": [k.grandma] }[a.family] || [k.moms[0], k.dads[0]];
  /* When one grown-up is shown, scenes take turns so both parents are in the book. */
  if (/^(one|parent2?)$/.test(scene.beside) && all.length > 1) all = [all[second ? 1 : 0]];
  return all.map(function (f) { return { file: "family/" + f }; });
}
/* A friend is never someone who is already in the family. */
function friendOf(k, picked, pose) {
  var family = picked ? picked.kid.concat(ON_SHEET[k.id]) : [];
  var friend = [k.friend, "cast/boy-blond-wave", "cast/girl-red-wave", "cast/girl-haitian-wave", "cast/boy-indian-wave", "cast/girl-chinese-wave"].filter(function (f) {
    var id = f.slice(0, 5) === "cast/" ? ON_SHEET[f.slice(5, -5)] : f.slice(7);
    return !id || (family.indexOf(id) < 0 && id !== ON_SHEET[k.id]);
  }).filter(function (f) { return !pose || f.slice(0, 5) === "cast/"; })[0];
  return pose ? friend.replace(/wave$/, pose) : friend;
}
/* The teacher is a grown-up who isn't in this child's family. */
function teacherOf(k, picked) {
  var family = picked ? picked.mom.concat(picked.dad, picked.grandma, picked.grandpa) : k.moms.concat(k.dads);
  return "family/" + TEACHERS.filter(function (id) { return family.indexOf(id) < 0; })[0];
}
var TEACHERS = ["korean-a-3", "black-american-a-3", "spanish-a-3", "fam1-3"];
/* Only the people the parent picked are ever shown. */
function pickedGrownUps(a, scene, k, f, home, second) {
  var file = function (id) { return { file: "family/" + id }; };
  var grandma = f.grandma[0] || (a.extra === "e" ? k.grandma : ""), grandpa = f.grandpa[0] || (a.extra === "E" ? k.grandpa : "");
  if (scene.beside === "both") {
    var all = f.mom.concat(f.dad);
    if (grandma) all.unshift(grandma);
    if (grandpa) all.push(grandpa);
    return all.map(file).concat(f.kid.map(function (id) { return { file: "family/" + id, front: true }; }));
  }
  if (a.extra === "e" && !home) return [file(grandma)];
  if (a.extra === "E" && !home) return [file(grandpa)];
  var parents = f.mom.concat(f.dad);
  if (!parents.length) parents = a.extra === "e" ? f.grandpa.concat(f.grandma) : f.grandma.concat(f.grandpa);
  if (scene.beside === "parents") return parents.map(file);
  if (!parents.length) return [];
  /* When one grown-up is shown, scenes take turns so everyone gets a page. */
  return [file(parents[(second ? 1 : 0) % parents.length])];
}
/* Where a group stands: grown-ups in a row at the back, children in front. */
function groupPlaces(grown, kids) {
  var m = kids + 1, step = m > 3 ? 215 : 230, front = [];
  for (var i = 0; i < m; i++) front.push(768 + (i - (m - 1) / 2) * step);
  var me = Math.floor((m - 1) / 2), back;
  if (!kids) back = [[], [960], [545, 1000], [440, 768, 1096], [330, 622, 914, 1206], [250, 509, 768, 1027, 1286], [210, 433, 656, 880, 1103, 1326]][grown] || [];
  else if (grown === 1) back = [front[m - 1] + 235];
  else if (grown === 2) back = [front[0] - 215, front[m - 1] + 225];
  else { back = []; var from = Math.min(front[0] - 200, 768 - (grown - 1) * 132), to = 1536 - from; for (i = 0; i < grown; i++) back.push(from + (to - from) * i / (grown - 1)); }
  return { back: back, front: front, me: me };
}
/* The child leans back in the dentist's chair with a blanket over their legs.
   The chair is part of the room's painting, so its near armrest is painted again on top. */
var CHAIR = { hip: [232, 622], lean: 0.42, legs: 1.2,
  /* [size, how much of the picture shows above the blanket] */
  child: [1.2, 0.56], bear: [1.02, 0.56], bunny: [1.34, 0.64], owl: [0.74, 0.8],
  arm: [[158, 566], [172, 552], [250, 545], [325, 546], [342, 558], [338, 574], [300, 579], [215, 584], [170, 588], [158, 580]] };
function paintSeated(ctx, img, bg, flip, kid) {
  var m = flip ? -1 : 1, hx = flip ? ART_W - CHAIR.hip[0] : CHAIR.hip[0], hy = CHAIR.hip[1], w = img.width, h = img.height, fit = CHAIR[kid] || CHAIR.child, k = fit[0] * 510 / h, cut = h * fit[1];
  function part(turn, from, to) {
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(turn); ctx.scale(k, k);
    ctx.drawImage(img, 0, from, w, to - from, -w / 2, from - cut, w, to - from); ctx.restore();
  }
  if (fit === CHAIR.child) part(-m * CHAIR.legs, h * 0.7, h);
  part(-m * CHAIR.lean, 0, cut + 14);
  ctx.save(); ctx.translate(hx, hy); ctx.scale(m * 1.13, 1.13); ctx.rotate(Math.PI / 2 - CHAIR.legs);
  ctx.beginPath(); ctx.moveTo(-62, -58); ctx.bezierCurveTo(-10, -92, 60, -84, 120, -70); ctx.bezierCurveTo(160, -62, 182, -58, 196, -50);
  ctx.bezierCurveTo(206, -10, 206, 34, 194, 74); ctx.bezierCurveTo(130, 92, 40, 92, -40, 70); ctx.bezierCurveTo(-74, 40, -78, -20, -62, -58); ctx.closePath();
  var g = ctx.createLinearGradient(0, -90, 0, 92);
  g.addColorStop(0, "#f8ecd2"); g.addColorStop(0.55, "#efdcb6"); g.addColorStop(1, "#d8bd8e");
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = "rgba(92,66,44,0.75)"; ctx.stroke();
  ctx.clip(); ctx.lineWidth = 9; ctx.strokeStyle = "rgba(84,146,140,0.55)";
  [150, 172].forEach(function (x) { ctx.beginPath(); ctx.moveTo(x, -90); ctx.quadraticCurveTo(x + 14, 0, x, 95); ctx.stroke(); });
  ctx.lineWidth = 3; ctx.strokeStyle = "rgba(140,104,66,0.28)";
  [[-30, 30, 40, 8], [-20, 56, 90, 40], [10, -50, 100, -40]].forEach(function (f) { ctx.beginPath(); ctx.moveTo(f[0], f[1]); ctx.quadraticCurveTo((f[0] + f[2]) / 2, f[1] - 14, f[2], f[3]); ctx.stroke(); });
  ctx.restore();
  ctx.save(); if (flip) { ctx.translate(ART_W, 0); ctx.scale(-1, 1); }
  ctx.beginPath(); CHAIR.arm.forEach(function (p, i) { ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.clip();
  ctx.drawImage(bg, 0, 0, ART_W, ART_H); ctx.restore();
}
/* ================= PEOPLE TOGETHER =================
   Real scenes of one child with their own grown-ups: hugging, kneeling down, looking at each other.
   They are used when the people in the book are the people in the picture. Anyone else gets the
   separate figures. scene: [picture in assets/together, height, who is in it] */
var TOGETHER = {
  "cover-elder": ["cover", 740, "grandma"], "park.wave.one": ["walk", 760, "grandma"], "living.build.one.train": ["blocks", 660, "grandma"],
  "-living.wave.one.shoes+backpack": ["puzzled", 760, "grandma"], "porch.wave.one": ["wrongname", 750, "grandma"], "-porch.wave.one": ["hello", 640, "grandma"],
  "-living.build.one.basket": ["hum", 700, "grandma"], "kitchen.eat.one": ["table", 740, "grandma"], "-park.jump.one": ["foreheads", 710, "grandma"],
  "bedroom.sleep.one": ["bed", 760, "grandma"], "read-chair": ["reading", 670, "grandma"], "listening": ["lap", 690, "grandma"],
  "living.read.one": ["cuddle", 660, "mom dad"], "living.sad.parents": ["sad", 640, "mom dad"], "-living.sad.parents": ["sad", 640, "mom dad"],
  "-living.calm.parents": ["kind", 750, "mom dad"], "living.wave.both": ["cuddle", 660, "mom dad"], "-living.wave.both": ["cuddle", 660, "mom dad"],
  "park.calm..": ["breathe", 640, "mom"], "living.calm.parent": ["breathe", 640, "mom"], "bedroom.sad.parent.teddy": ["hug", 700, "mom"]
};
/* The children who have these pictures, each with their own first Mom, Dad and Grandma. */
var TOGETHER_KIDS = {
  "boy-blond": "cover walk blocks puzzled wrongname hello hum table foreheads bed reading lap cuddle sad kind breathe hug",
  "girl-red": "cover walk blocks puzzled wrongname hello hum table foreheads bed cuddle sad kind breathe hug"
};
function togetherFor(a, scene) {
  var t = TOGETHER[a.scene];
  if (!t || (TOGETHER_KIDS[a.kid] || "").split(" ").indexOf(t[0]) < 0) return null;
  var k = kidById(a.kid), own = { mom: k.moms[0], dad: k.dads[0], grandma: k.grandma };
  var who = t[2].split(" ").map(function (w) { return own[w]; }), picked = readFamily(a.family), parents, all;
  if (picked) {
    parents = picked.mom.concat(picked.dad); all = parents.concat(picked.grandma, picked.grandpa);
    if (/both/.test(a.scene) && (picked.kid.length || picked.grandma.length || picked.grandpa.length)) return null;
  } else {
    parents = { "mom-dad": [k.moms[0], k.dads[0]], "single-mom": [k.moms[0]], "single-dad": [k.dads[0]], "two-moms": k.moms, "two-dads": k.dads }[a.family] || [];
    all = parents.concat(a.extra === "e" || a.family === "grandparent" ? [k.grandma] : []);
  }
  if (!who.every(function (w) { return all.indexOf(w) >= 0; })) return null;
  /* A picture of the parents must show all of them. */
  if (who.length > 1 && parents.length !== who.length) return null;
  return { file: "together/" + a.kid + "-" + t[0], height: t[1] };
}
/* The painted people were cut from white or cream paper, which left a pale rim.
   The rim takes the color of the paint just inside it. */
var cleaned = {};
function cleanFigure(path) {
  if (!cleaned[path]) cleaned[path] = rawImg(path).then(function (img) {
    var c = document.createElement("canvas"), w = c.width = img.naturalWidth, h = c.height = img.naturalHeight, ctx = c.getContext("2d"), d;
    ctx.drawImage(img, 0, 0);
    try { d = ctx.getImageData(0, 0, w, h); } catch (e) { return img; }
    var p = d.data, src = new Uint8ClampedArray(p), depth = new Uint8Array(w * h), x, y, i, n;
    for (i = 0; i < w * h; i++) depth[i] = p[i * 4 + 3] > 200 ? 9 : 0;
    /* How many steps each pixel is from the outside, up to 3. */
    for (n = 1; n <= 3; n++) for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      i = y * w + x;
      if (depth[i] === 9 && ((x > 0 && depth[i - 1] === n - 1) || (x < w - 1 && depth[i + 1] === n - 1) || (y > 0 && depth[i - w] === n - 1) || (y < h - 1 && depth[i + w] === n - 1))) depth[i] = n;
    }
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      i = y * w + x;
      if (depth[i] > 2 || !src[i * 4 + 3]) continue;
      var r = 0, g = 0, b = 0, total = 0;
      for (var yy = Math.max(0, y - 4); yy <= Math.min(h - 1, y + 4); yy++) for (var xx = Math.max(0, x - 4); xx <= Math.min(w - 1, x + 4); xx++) {
        var j = yy * w + xx;
        if (depth[j] < 3) continue;
        var k = 1 / (1 + (xx - x) * (xx - x) + (yy - y) * (yy - y));
        r += src[j * 4] * k; g += src[j * 4 + 1] * k; b += src[j * 4 + 2] * k; total += k;
      }
      if (!total) { if (src[i * 4] + src[i * 4 + 1] + src[i * 4 + 2] > 540) p[i * 4 + 3] = 0; continue; }
      if (src[i * 4] + src[i * 4 + 1] + src[i * 4 + 2] > (r + g + b) / total + 24) { p[i * 4] = r / total; p[i * 4 + 1] = g / total; p[i * 4 + 2] = b / total; }
      if (depth[i] === 1) p[i * 4 + 3] = src[i * 4 + 3] * 0.6;
    }
    ctx.putImageData(d, 0, 0);
    return c;
  }).catch(function (e) { delete cleaned[path]; throw e; });
  return cleaned[path];
}
/* People stand in the same light as the room: moonlight in a bedroom, warm light
   elsewhere, and a little darker near the floor. */
function inRoomLight(img, night) {
  var c = document.createElement("canvas"), ctx = c.getContext("2d"), w = c.width = img.width, h = c.height = img.height;
  ctx.drawImage(img, 0, 0);
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = night ? "rgb(206,184,172)" : "rgb(255,246,232)"; ctx.fillRect(0, 0, w, h);
  var g = ctx.createLinearGradient(0, h * 0.45, 0, h);
  g.addColorStop(0, "rgba(45,28,20,0)"); g.addColorStop(1, "rgba(45,28,20,0.22)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.globalCompositeOperation = "destination-in"; ctx.drawImage(img, 0, 0);
  return c;
}
function paintArt(path, width) {
  var a = readArt(path), scene = sceneOf(a.scene) || SCENES["rainbow-wave"], animal = isAnimal(a.kid);
  var flip = scene.place[0] === "-", x = scene.x || 768, pose = scene.pose, things = (scene.things || []).slice(), littleOne = null;
  if (animal) pose = { sleep: "calm", pajamas: "wave" }[pose] || pose;
  /* The animals' baby is a small one of their own kind. */
  if (animal && scene.spec) things = things.filter(function (t) { if (t[0] === "baby") littleOne = { file: "cast/" + a.kid + "-calm", x: t[1], floor: 965, scale: 0.5 }; return t[0] !== "baby"; });
  if (!scene.spec && a.extra === "n" && (scene.beside === "both" || /^(teddy|baby-song|listening)/.test(a.scene))) {
    var babyX = /^teddy/.test(a.scene) ? 480 : /^baby-song/.test(a.scene) ? 925 : /^listening/.test(a.scene) ? 370 : 1120;
    if (animal) littleOne = { file: "cast/" + a.kid + "-calm", x: babyX, floor: 965, scale: 0.5 }; else things.push(["baby", babyX, 965, 290]);
  }
  if (!scene.spec && a.extra === "s" && /^(feelings|listening|cover-living)(-2)?$/.test(a.scene)) things.push(["tablet", 430, 950, 260]);
  var cast = grownUps(a, scene), floor = 940, figures = [];
  var side = x > 768 ? -1 : 1, group = null;
  if (/^(both|parents)$/.test(scene.beside) && !animal) {
    var little = cast.filter(function (g) { return g.front; }).length;
    group = groupPlaces(cast.length - little, little);
    if (little) x = group.front[group.me];
    var spots = group.front.filter(function (_, i) { return i !== group.me; });
    things.forEach(function (t) { if (t[0] === "baby" && (!scene.spec || little)) t[1] = Math.min(1410, Math.max(1120, group.front[little] + 235)); });
    cast.forEach(function (g) { g.at = g.front ? spots.shift() : group.back.shift(); });
  }
  cast.forEach(function (g, i) {
    var gx = g.at !== undefined ? g.at : /^(both|parents)$/.test(scene.beside) ? (cast.length === 1 ? 960 : [545, 1000][i]) : x + side * (scene.seated ? 400 : pose === "eat" ? 330 : pose === "sleep" ? 350 : /^(build|read|eat|sad)$/.test(scene.friendPose) ? 340 : 275);
    /* Grown-ups stand a step behind the child. A friend stands level. */
    figures.push({ file: g.file, x: gx, floor: scene.beside === "friend" ? floor : g.front ? floor - 6 : floor - 28, scale: g.scale || 1, back: scene.beside !== "friend" && !g.front });
  });
  figures.push({ file: "cast/" + a.kid + "-" + pose, x: x, floor: pose === "jump" ? floor - 75 : floor + (pose === "sleep" ? 15 : 0), scale: scene.close ? 2.1 : scene.big ? 1.45 : pose === "sleep" ? 0.82 : 1, jump: pose === "jump", kid: true, seated: scene.seated });
  things.forEach(function (t) { figures.push({ file: "things/" + t[0], x: t[1], floor: t[2], height: t[3] }); });
  if (littleOne) figures.push(littleOne);
  var near2 = togetherFor(a, scene);
  if (near2) {
    figures = [{ file: near2.file, x: 768, floor: 960, height: near2.height, together: true }];
  }
  figures.sort(function (p, q) { return (p.back ? 0 : 1) - (q.back ? 0 : 1) || (p.jump ? floor : p.floor) - (q.jump ? floor : q.floor); });
  return Promise.all([rawImg("assets/places/" + scene.place.replace("-", "") + ".jpg")].concat(figures.map(function (f) { return cleanFigure("assets/" + f.file + ".webp"); }))).then(function (imgs) {
    var c = document.createElement("canvas"), ctx = c.getContext("2d"), s = width / ART_W;
    c.width = width; c.height = Math.round(ART_H * s);
    ctx.scale(s, s); ctx.imageSmoothingQuality = "high";
    /* The camera steps closer when fewer people are in the picture. */
    var near = near2 ? 1.2 : scene.seated ? (scene.beside ? 1.2 : 1.46) : scene.close ? 1 : scene.beside ? 1.08 : pose === "sleep" ? 1.17 : scene.big ? 1.1 : scene.twin ? 1.6 : 1.32;
    var lefts = figures.map(function (f, i) { return f.x - imgs[i + 1].width * (f.height ? f.height / imgs[i + 1].height : f.scale) / 2; }), rights = figures.map(function (f, i) { return 2 * f.x - lefts[i]; });
    var middle = (Math.min.apply(null, lefts) + Math.max.apply(null, rights)) / 2;
    var half = ART_W / near / 2, cx = Math.max(half, Math.min(ART_W - half, middle)), bottom = near2 ? 1000 : scene.seated && !scene.beside ? 925 : scene.beside ? 990 : near > 1 ? 1012 : ART_H;
    ctx.scale(near, near); ctx.translate(half - cx, ART_H / near - bottom);
    var bg = imgs[0], zoom = scene.close || scene.big ? 1.15 : 1;
    ctx.save();
    if (flip) { ctx.translate(ART_W, 0); ctx.scale(-1, 1); }
    ctx.drawImage(bg, ART_W * (1 - zoom) / 2, ART_H * (1 - zoom), ART_W * zoom, ART_H * zoom);
    ctx.restore();
    var night = /bedroom/.test(scene.place);
    figures.forEach(function (f, i) {
      var img = imgs[i + 1], k = f.height ? f.height / img.height : f.scale, w = img.width * k, h = img.height * k;
      var foot = f.kid && scene.close ? 1330 : f.kid && scene.big ? f.floor + 40 : f.floor;
      if (f.seated) { paintSeated(ctx, img, bg, flip, a.kid); return; }
      /* A soft shadow on the floor, so nobody floats. */
      var sw = f.together ? w * 0.56 : Math.min(w * 0.62, 330), sy = (f.jump ? floor + 10 : foot - 6);
      ctx.save(); ctx.translate(f.x + 12, sy); ctx.scale(1, 0.16);
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, sw);
      g.addColorStop(0, "rgba(38,28,30," + (f.jump ? 0.28 : 0.5) + ")"); g.addColorStop(0.55, "rgba(38,28,30,0.22)"); g.addColorStop(1, "rgba(38,28,30,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, sw, 0, 7); ctx.fill(); ctx.restore();
      ctx.drawImage(inRoomLight(img, night), f.x - w / 2, foot - h, w, h);
    });
    return c;
  });
}
/* Which part of a picture to keep when a page trims it, from 0 (left, top) to 1 (right, bottom).
   Only for scenes where trimming evenly would cut into somebody. */
function artFocus(path) {
  var a = readArt(path), s = sceneOf(a.scene) || {};
  if (s.seated) return { x: s.place[0] === "-" ? 1 : 0, y: 0.08 };
  return s.beside || togetherFor(a, s) ? { x: 0.5, y: 0.72 } : null;
}
/* A finished picture, ready to show or print. Each one is painted once. */
function keptPicture(url) {
  return new Promise(function (resolve, reject) {
    var img = new Image();
    img.onload = function () { resolve(img); }; img.onerror = reject;
    img.src = url;
  });
}
function artImg(path, width) {
  width = width || ART_W;
  var key = width + path;
  /* Books saved by the site before December 2026 hold their pictures inside them. */
  if (/^data:image\//.test(path)) return keptPicture(path);
  if (!readArt(String(path))) return Promise.reject(new Error("This picture is no longer here."));
  if (!artCache[key]) artCache[key] = paintArt(path, width).then(function (c) {
    return new Promise(function (resolve, reject) {
      c.toBlob(function (b) {
        c.width = c.height = 0;
        if (!b) { reject(new Error("This device ran out of room for the picture.")); return; }
        var img = new Image();
        img.onload = function () { img.focusOn = artFocus(path); resolve(img); }; img.onerror = reject;
        img.src = URL.createObjectURL(b);
      }, "image/jpeg", 0.92);
    });
  }).catch(function (e) { delete artCache[key]; throw e; });
  return artCache[key];
}
/* ---------- something to see, and words, while a picture is on its way ---------- */
function waitFor(img, frame) {
  frame.classList.remove("no-picture"); frame.classList.add("waiting");
  img.onload = function () { frame.classList.remove("waiting"); };
  img.onerror = function () { frame.classList.remove("waiting"); frame.classList.add("no-picture"); };
}
/* Shows a finished page while the rest are made. */
function waitPicture(frame, src) {
  if (!src) return;
  var img = frame.querySelector("img");
  if (!img) { img = document.createElement("img"); img.alt = ""; frame.appendChild(img); }
  img.src = src; frame.classList.remove("waiting");
}
/* Fills in every <img data-art> inside a part of the page. */
function showPictures(root) {
  root.querySelectorAll("img[data-art]").forEach(function (img) {
    var path = img.dataset.art, small = +img.dataset.width || 0;
    if (!path) return;                    /* a cover that holds a photo is already drawn */
    if (img.dataset.shown === path) return;
    if (!img.getAttribute("src")) waitFor(img, img.parentNode);
    artImg(path, small).then(function (done) { if (img.dataset.art === path) { img.src = done.src; img.dataset.shown = path; } })
      .catch(function () { img.dispatchEvent(new Event("error")); });
  });
}

/* ================= WHICH PICTURE GOES WITH WHICH WORDS =================
   Each list names, for every beat of the story in order, the picture that shows
   that beat's moment. */
var TOPIC_IMGS = {
  "manners-tidy":     ["living.build..train+ball","-living.wave..blocks+ball","living.wave.parents.basket","-living.wave..basket+teddy","living.build..basket","living.wave..basket+ball","living.jump..basket","-living.wave..basket+train","living.jump..","-living.jump.both","-living.wave.parent2","living.wave..basket","-living.jump..basket","-living.read.parent","sleep-tight"],
  "manners-please":   ["kitchen.wave.parent","-kitchen.wave.parent2","kitchen.wave.parents","-kitchen.jump.parent","park.wave.friend.ball","-park.jump.friend","-porch.wave.friend.ball","porch.calm..ball","living.wave.parents","porch.wave.friend","park.jump..","kitchen.eat.parents","bedroom.wave..teddy","-living.jump.both","bed-moon"],
  "manners-listen":   ["living.build.parents.shoes","-living.wave.parent.shoes","porch.wave.parent2","park.wave.parent","living.read.parents","classroom.read.teacher","living.wave..puzzle","-living.calm..puzzle","living.jump.parents","-living.build..train+ball","park.wave.friend.ball","-park.calm..","porch.jump..","-living.wave.both","bed-moon"],
  "manners-share":    ["living.build..train","-living.build.friend","living.build.friend:build","park.jump.friend.ball","-park.calm.friend.ball","park.wave.friend.ball","park.jump.parents","living.build..teddy+train","-living.build.friend:build.train","classroom.wave.friend.puzzle","-porch.wave.friend","porch.jump.friend","living.jump.both","-park.jump..","bed-moon"],
  "control-store-toy":["shop.wave.parents.cart","shop.wave..teddy+ball","-shop.jump..teddy","shop.wave.parent.teddy","-shop.sad.parents","shop.upset..teddy","-shop.sad..teddy","shop.calm.parent","-shop.wave.parent2.teddy","shop.wave.parents","-shop.wave..teddy","shop.jump..cart","-shop.jump.parents","living.build..train+ball","park.wave.."],
  "control-tantrums": ["living.build..","living.upset..blocks","-living.upset..blocks","living.sad..blocks","-living.sad.parents","living.upset..teddy","living.calm.parent","-living.wave.parent2.blocks","living.wave.both","-living.build..basket","living.calm..basket","bedroom.wave..teddy","-living.jump.parents","park.jump..","bed-moon"],
  "control-calm":     ["living.upset..puzzle","living.calm..puzzle","living.jump..puzzle","-living.read..puzzle","-living.wave.parents","park.calm.friend","park.jump..","-porch.wave.friend","classroom.wave.friend","living.jump.parents","-classroom.wave..puzzle","bedroom.calm..teddy","-park.calm..","living.wave.both","bed-moon"],
  "habits-food":      ["kitchen.wave.parents","-kitchen.eat..","kitchen.upset.parent","-kitchen.upset.parents","kitchen.eat.parent","-kitchen.eat.parent2","kitchen.eat..","kitchen.jump.parents","porch.jump..","-kitchen.eat.parents","shop.wave..cart","-kitchen.wave.parent","-kitchen.jump..","-kitchen.wave.both","bed-moon"],
  "habits-bedtime":   ["park.wave..ball","living.wave.parents","bathroom.brush..","-bathroom.brush.parent2","-bathroom.jump..","bathroom.pajamas.parent","-bedroom.pajamas..","living.pajamas.parents","bedroom.sleep..teddy","-bedroom.sleep..","bedroom.pajamas.parent","bedroom.sleep.parents","bed-moon","-bedroom.sleep..teddy","-bedroom.sleep.parent2"],
  "school-focus":     ["classroom.wave..backpack","classroom.read.teacher","-classroom.wave..","-classroom.read.friend:read","classroom.jump..","living.read..","-living.read.parents","living.upset..","-living.jump..","living.wave.parents","park.jump.friend.ball","classroom.wave.friend","-classroom.calm..","-living.wave..backpack","bed-moon"],
  "school-try":       ["living.upset..shoes+puzzle","porch.upset..shoes","-porch.sad..shoes","porch.wave.parents.shoes","-porch.calm.parent.shoes","porch.jump..shoes","classroom.wave..puzzle","-classroom.calm..puzzle","classroom.jump..puzzle","-living.wave..backpack","living.wave.parent.backpack","living.jump.parents","-porch.wave..shoes","-park.calm..","bed-moon"],
  "social-friend":    ["-park.wave.friend:jump.ball","park.wave..","-porch.wave.friend","park.jump.friend:jump.ball","park.wave.friend","-park.wave.friend:sad","park.jump.friend","classroom.wave.friend:eat","-classroom.read.friend:read","living.build.friend.ball","-living.wave.friend.puzzle+ball","porch.wave.friend","living.wave.parents","classroom.wave.friend","bed-moon"],
  "memory-loss":      ["park.wave.one","living.build.one.train","-living.wave.one.shoes+backpack","porch.wave.one","-porch.sad..","living.sad.parents","-living.calm.parents","living.read.one","park.calm..","-porch.wave.one","-living.build.one.basket","kitchen.eat.one","bedroom.sad.parent.teddy","-park.jump.one","bedroom.sleep.one"],
  "dentist":          ["porch.wave.parents","bathroom.brush..","-porch.sad..","living.sad.parent","-living.wave.parents","-bathroom.brush.parent","bedroom.wave..teddy","porch.wave..","dentist-hello","dentist-room","dentist-breath","dentist-count","dentist-done","-porch.jump.parents","bed-moon"],
  "first-day":        ["living.jump..backpack","porch.wave..backpack","-porch.sad..backpack","porch.wave.parents","classroom.wave.parents","classroom.calm..backpack","classroom.wave.teacher","-classroom.wave..puzzle+blocks","classroom.wave.friend:build","-classroom.build.friend:build","classroom.calm..","-classroom.wave.teacher","classroom.jump.parents","living.jump.parents","bed-moon"],
  "saying-sorry":     ["living.build.friend:build","-living.upset.friend:upset.blocks","living.upset..blocks","-living.sad.friend:sad.blocks","living.sad..","-living.calm..","living.wave.parents","-living.wave.friend:sad","living.wave.friend.blocks","-living.build.friend:build","living.build.friend:build.basket","-living.wave.friend","porch.jump..","-living.wave.both","bed-moon"],
  "new-baby":         ["living.jump..baby","-living.upset..baby","living.wave.both.baby","-living.build.parent.baby","living.upset..","-living.sad.parents","living.wave.parents.baby","bedroom.wave.parent2","park.calm..","living.wave.parent.puzzle+blocks","-living.build.parent.basket","living.calm..baby","-living.wave.parents","living.jump.both.baby","bedroom.sleep..baby"],
  "screen-time":      ["living.wave..tablet","living.wave.parents.tablet","-living.wave..tablet","-living.wave.parent.tablet","living.upset.parent2.tablet","-living.upset.parents","living.sad.parent.tablet","-living.calm..","living.jump..tablet","-living.wave..puzzle+blocks","living.build..","park.wave.parent.ball","living.jump.parents","-park.jump..","bed-moon"]
};
var CUSTOM_IMGS = ["porch.jump..","-porch.wave..","living.wave.parents","-living.upset..","park.calm..","porch.wave.friend","living.build..","-living.sad..","living.wave.parent2","-living.jump..","living.build..blocks","living.jump.parents","park.jump..","-porch.wave.friend","-park.wave.."];
function pageImgKey(topicKey, beatIndex) {
  var list = TOPIC_IMGS[topicKey] || CUSTOM_IMGS;
  return list[beatIndex % list.length];
}
var KEY_CATEGORY = {
  "play-blocks": "play", "tidy-bin": "tidy", "blocks-table": "tidy", "teddy": "calm",
  "highfive": "family", "proud-star": "proud", "calm-breath": "calm", "plate-veg": "eat",
  "brush-teeth": "teeth", "bed-moon": "sleep", "read-chair": "read", "dance-clean": "play",
  "store-toy": "store", "store-cart": "store", "school-desk": "school", "puzzle": "school",
  "tie-shoes": "school", "parents-hug": "family", "rainbow-wave": "park", 
  "bubbles": "park", "door-wave": "school",
  "apple": "eat", "ball": "park", "friends": "family", "feelings": "calm",
  "feelings-pout": "calm", "tower-fall": "play", "food-unsure": "eat", "food-taste": "eat",
  "bath": "sleep", "pajamas": "sleep", "teeth-done": "teeth", "swing": "park",
  "baby-song": "baby", "dentist-hello": "dentist", "dentist-room": "dentist", "dentist-breath": "dentist", "dentist-count": "dentist", "dentist-done": "dentist",
  "listening": "family", "tucked-in": "sleep", "sleep-tight": "sleep"
};

function starKid() { return S.mode === "animals" ? S.animal : S.look; }
function artExtra(topic) {
  topic = topic || S.topic;
  if (topic === "memory-loss") return /\b(grandpa|grandfather|gramps|papa|pop|pops|poppy|pop-pop|zayde|zaide|zeyde|abuelo|nonno|opa|pépé|pepe|dada|nana ?ji|lolo|yeye)\b/i.test($("elderName").value) ? "E" : "e";
  return topic === "new-baby" ? "n" : topic === "screen-time" ? "s" : "";
}
function sceneArt(key, topic) { return artKey(key, starKid(), S.family, artExtra(topic)); }
function coverArt() { return sceneArt(COVER_FOR[S.topic] || "cover-park"); }

/* ================= PICTURE PICKER =================
   The child in the book stays the same child on every page. When a picture is
   needed twice, the second time is a close-up. */
var CLOSE_UP = 1.32;
/* The next-best picture when this child has no picture of the exact moment. */
var NEXT_BEST = {
  "apple": ["plate-veg"], "food-unsure": ["plate-veg"], "food-taste": ["plate-veg"],
  "tucked-in": ["bed-moon"], "sleep-tight": ["bed-moon"], "pajamas": ["teddy", "bed-moon"], "teddy": ["bed-moon"],
  "swing": ["rainbow-wave"], "ball": ["rainbow-wave", "friends"], "bubbles": ["rainbow-wave"], "door-wave": ["rainbow-wave"],
  "tower-fall": ["blocks-table"], "feelings": ["calm-breath"], "feelings-pout": ["puzzle", "calm-breath"],
  "parents-hug": ["listening", "tucked-in", "highfive"],
  "listening": ["parents-hug"], "read-chair": ["parents-hug", "tucked-in", "listening"], "tidy-bin": ["blocks-table"], "puzzle": ["blocks-table"],
  "dance-clean": ["rainbow-wave", "highfive"], "tie-shoes": ["door-wave", "blocks-table"], "school-desk": ["proud-star"],
  "teeth-done": ["proud-star"], "highfive": ["dance-clean", "proud-star", "parents-hug"], "store-toy": ["listening"], "store-cart": ["highfive"]
};
Object.keys(KEY_CATEGORY).forEach(function (k) {
  KEY_CATEGORY[k + "-2"] = KEY_CATEGORY[k];
  NEXT_BEST[k] = [k + "-2"].concat(NEXT_BEST[k] || []);
});
var ALL_PICTURES = Object.keys(KEY_CATEGORY).filter(function (k) { return SCENES[k]; });
var pictureUses = {}, pagesPlaced = 0, wantedLater = [];
function startPicking(wantedInOrder) { pictureUses = {}; pagesPlaced = 0; wantedLater = wantedInOrder.slice(); }
/* Lowest score wins: a good match first, then the least-used picture.
   The same picture never appears within three pages of itself. */
function choosePicture(files, scoreOf) {
  var best = null, bestScore = Infinity;
  files.forEach(function (file, i) {
    var use = pictureUses[file] || { count: 0, last: -99 };
    var score = scoreOf(i) + use.count * 2.5 + (pagesPlaced - use.last <= 3 ? 20 : 0) + (use.count > 2 ? 50 : 0) + i * 0.001;
    if (score < bestScore) { bestScore = score; best = file; }
  });
  var used = pictureUses[best] || { count: 0, last: 0 };
  pictureUses[best] = { count: used.count + 1, last: pagesPlaced };
  pagesPlaced += 1;
  /* A close-up would cut off a grown-up's head, so those pictures are only turned around. */
  return { img: best, view: SCENES[readArt(best).scene].beside || SCENES[readArt(best).scene].seated ? (used.count ? 3 : 0) : Math.min(used.count, 2) };
}
/* A "!" after a picture name means: use this one even if it was used before. */
function pickKidImg(wanted) {
  var insist = wanted.slice(-1) === "!";
  if (insist) wanted = wanted.slice(0, -1);
  wantedLater.shift();
  /* Story pages name their own scene, so they always get exactly that one. */
  if (sceneOf(wanted) && sceneOf(wanted).spec || pagesPlaced < 15 && SCENES[wanted]) { pagesPlaced += 1; return { img: sceneArt(wanted), view: 0 }; }
  var keys = ALL_PICTURES, next = NEXT_BEST[wanted] || [], kind = KEY_CATEGORY[wanted];
  return choosePicture(keys.map(function (k) { return sceneArt(k); }), function (i) {
    var k = keys[i];
    if (k === wanted) return insist ? -5 : 0;
    if (next.indexOf(k) >= 0) return 1 + next.indexOf(k) * 0.1;
    if (wantedLater.indexOf(k) >= 0) return 4.5;
    return KEY_CATEGORY[k] === kind ? 2 : 3;
  });
}
