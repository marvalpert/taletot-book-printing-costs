/* TaleTot: the 18 stories and the tips for grown-ups */
"use strict";

/* ================= STORY LIBRARY ================= */
var STORIES = {
  "manners-tidy": { title: "Picking Up Toys & Tidy-Up Time", note: {
    lesson: "Cleaning up is part of playing. Toys have homes, and putting them away keeps the room safe and ready for next time.",
    talk: "After reading, ask: “Where does this toy live?” Let your child show you they know. Praise the finished, tidy floor — not just the effort of starting.",
    practice: "Pick a tidy-up song and use it as a timer: can everything be put away before the song ends? Start with one small corner so success comes quickly.",
    deal: "Make tidy-up a fixed part of the day — same time, same song, same expectation — so it stops being a negotiation. If you ask, follow through every time: an instruction that only sometimes counts teaches children to wait you out. Praise the finished job with specifics (“Every block is back on the shelf!”), and tidy alongside them at first — children copy what they see far more than what they hear." },
    beats: [
      "{name} is playing happily with colorful blocks and toys.",
      "The clock says playtime is ending — tidy-up time is beginning.",
      "Working together with {family} makes cleaning up feel like a game.",
      "Teddy goes back into the cozy toy bin, safe and sound.",
      "Colorful blocks stack neatly on the low shelf, one by one.",
      "{name} finds a home for every single toy — even the runaway ball.",
      "A tidy-up song makes the job go fast. Sing, sort, done!",
      "Step by step, {name} keeps going until the job is finished.",
      "Look at that clean floor! There is room to dance again.",
      "High five, {family}! Teamwork made it happen.",
      "Taking care of our things shows we are growing up.",
      "A neat room is a safe room, ready for tomorrow's adventures.",
      "{name} stands tall — a real tidy-up superstar.",
      "Time to rest and relax in a clean, cozy room.",
      "Sweet dreams, {name}. Tomorrow the toys will be ready to play again."
    ] },
  "manners-please": { title: "Saying Please & Thank You", note: {
    lesson: "“Please” and “thank you” turn a want into a kind request — and kind requests get kind answers much more often.",
    talk: "Ask your child which words feel like magic in your house. Talk about how it feels when someone asks them nicely instead of grabbing or shouting.",
    practice: "Use the magic words yourself all day, and gently prompt once — “What's the magic word?” — then celebrate every time your child uses them without being asked.",
    deal: "One calm prompt is enough — then wait. If you repeat it five times, the fifth repetition becomes the real rule. Use please and thank you yourself all day, because children copy tone before they copy words, and thank them warmly every time the words come without a prompt. That praise, given right away and every time, is what turns a reminder into a habit." },
    beats: [
      "At snack time, {name} would love some apple slices.",
      "Magic words make requests kind: “Please, may I have some?”",
      "{family} smiles — kind words are lovely to hear.",
      "“Thank you!” says {name}, with a big smile.",
      "When {name} wants a turn with the ball, out come the magic words: “Please?”",
      "A friend shares the swing. “Thank you for sharing!” says {name}.",
      "Asking politely works so much better than grabbing or shouting.",
      "Sometimes the answer is “not right now” — and that is okay too.",
      "{family} is proud of the kind, respectful way {name} asks.",
      "Please and thank you make friends everywhere {name} goes.",
      "Kind words are like sunshine — they warm the whole room.",
      "At dinner, {name} says, “Please pass the peas. Thank you!”",
      "{name} even practices with Teddy: “Please, Teddy. Thank you, Teddy!”",
      "{family} gives {name} a hug for using such a respectful tone.",
      "Goodnight, {name}. Thank you for a kind day."
    ] },
  "manners-listen": { title: "Listening the First Time", note: {
    lesson: "Listening the first time means: stop what you're doing, look at the speaker, and listen — it keeps kids safe and saves everyone the chase.",
    talk: "Ask: “What do good listening ears do?” Let your child act it out. Talk about one time listening quickly really helped.",
    practice: "Play Simon Says to make listening fun, and praise it the moment it happens: “You listened the first time — that was wonderful.”",
    deal: "Give the instruction once, up close and at eye level — not shouted from another room — then follow through every single time, including tired days. Rules that hold on tired days too are the ones children actually learn. When they listen the first time, praise it immediately and specifically; catching the good behavior matters far more than correcting the misses." },
    beats: [
      "{family} calls, “{name}, time to put on your shoes!”",
      "Listening ears on! {name} stops, looks, and listens.",
      "Shoes on the first time — no fuss, no chase!",
      "At the park, listening keeps {name} safe near the swings.",
      "When {family} reads the directions, {name} listens to every word.",
      "At school, listening the first time helps {name} learn new things.",
      "Stopping to listen is hard when a puzzle is this much fun.",
      "Deep breath… ears on… {name} listens — the puzzle can wait a moment.",
      "{family} says, “Thank you for listening the first time!”",
      "Listening quickly means more time for playing!",
      "Friends listen to each other too — that is how games work.",
      "Eyes looking, ears listening, body calm. {name} can do it.",
      "Every day, {name}'s listening gets stronger and stronger.",
      "A big hug from {family} for a great listening day.",
      "Goodnight, good listener. Tomorrow is a brand-new day."
    ] },
  "manners-share": { title: "Sharing, Waiting Turns & Being Kind", note: {
    lesson: "Sharing doesn't mean losing a toy — it means the fun gets bigger, and taking turns makes games fair for everyone.",
    talk: "Ask how it felt to wait for a turn, and how it felt when a friend shared. Both feelings are worth naming out loud.",
    practice: "Practice with a timer at home: two minutes with a favorite toy each. Keep turns short and cheerful so waiting feels easy.",
    deal: "Keep turns short and let a timer — not you — decide when a turn ends, and keep that rule exactly the same every day. Praise the waiting and the handing-over the moment they happen. If one toy causes a battle every single day, put it away for a while instead of re-arguing it fresh each time; calm consistency beats repeated warnings." },
    beats: [
      "{name} has built a tower of blocks — the tallest one yet!",
      "A new friend is watching. “Would you like to build with me?” asks {name}.",
      "Building together makes an even bigger tower!",
      "Two kids, one ball. Taking turns makes the game fair.",
      "Waiting for a turn is hard… but {name} can wait and watch.",
      "“Your turn!” says {name} — and a new friend smiles.",
      "{family} sees {name} sharing and feels so proud.",
      "Even Teddy gets a turn with the favorite truck.",
      "Sharing does not mean losing. It means playing together.",
      "Piece by piece, the puzzle grows — one turn each.",
      "Kind hands, kind words, kind turns.",
      "{name} is learning that sharing makes fun bigger.",
      "{family} and {name} cheer for a day full of kindness.",
      "A sharing heart is a happy heart.",
      "Goodnight, {name}. Tomorrow there will be more friends to share with."
    ] },
  "control-store-toy": { title: "Handling Store Toy Wishes Calmly", note: {
    lesson: "Stores run on a plan — the list. A toy we want can go on a wish list instead of in the cart, and the big feelings that brings will pass.",
    talk: "Before your next trip, agree on the plan together: “Today we buy what's on the list.” Ask your child what they could do when a big want shows up.",
    practice: "Start a photo wish list on your phone. When your child wants something, take its picture together — it gives the want a place to go.",
    deal: "Agree the plan before you go in — “Today we buy what's on the list” — and keep your answer the same in the store as it was at home. The hardest and most important part: if crying sometimes ends in a yes, the crying will keep coming back, because an occasional reward makes a behavior stronger, not weaker. Stay calm and kind, use the wish-list photo so the want has somewhere to go, and praise the recovery — not just perfect behavior." },
    beats: [
      "{name} is at the store with {family}, helping with the list.",
      "Around the corner is the toy aisle — bright, shiny, wonderful!",
      "There it is! The most amazing toy {name} has ever seen.",
      "“Can we buy this? Please, please?” asks {name}.",
      "{family} kneels down. “Today we are only buying what is on our list.”",
      "Big feelings bubble up. Waiting is so hard.",
      "{name} wants to cry and stomp. The feelings feel too big.",
      "Slow breath in… slow breath out. {name} is calming down.",
      "“Can we take a picture of it for my wish list?” asks {name}.",
      "Holding hands, {name} walks on — calm and brave.",
      "Letting go of a big want is a strong thing to do.",
      "The shopping is done, and {name} helped the whole way.",
      "{family} is proud: “You handled a hard moment so well.”",
      "At home, {name} plays with old favorites and smiles.",
      "Wants come and go. {name} is learning to stay calm and strong."
    ] },
  "control-tantrums": { title: "Big Feelings & Calm Choices", note: {
    lesson: "Big feelings are okay — every feeling is. Hurting people or things is not. There are safe ways to let feelings out, and every storm passes.",
    talk: "When things are calm, help your child name the feeling: mad, sad, frustrated. Kids calm faster when the feeling has a name and a grown-up stays close.",
    practice: "Make a calm corner together — a pillow, a stuffy, a feelings picture. Practice slow breathing there when everyone is already calm, so it's ready in a storm.",
    deal: "During the storm, say little, stay close, and keep everyone safe — the teaching happens later, when brains are calm again. Hold the same boundary inside the storm as outside it; giving in mid-tantrum teaches that big storms move rules. Afterwards, reconnect with a hug and name what happened. And make sure every grown-up responds the same calm way — consistency between adults matters as much as consistency across days." },
    beats: [
      "{name} is building a tower. Up, up, up it goes…",
      "Crash! The tower falls down.",
      "A storm of feelings rushes in — mad, sad, and frustrated all at once.",
      "{name} wants to scream and throw. The feelings feel huge.",
      "{family} stays close and calm. “I am right here with you.”",
      "Stomp it out, squeeze a pillow, roar like a lion — safe ways to let feelings out.",
      "Slow breathing helps the storm clouds drift away.",
      "Now {name} can use words: “I felt mad when my tower fell.”",
      "A hug from {family} makes everything feel safer.",
      "Brick by brick, {name} builds the tower again.",
      "Big feelings are okay. Hurtful actions are not — and {name} chose safe ones.",
      "Cuddling Teddy helps the last wiggles of the storm fade away.",
      "{family} says, “You calmed your body all by yourself.”",
      "Every storm passes, and {name} is learning to sail through them.",
      "Goodnight, {name}. Rest now — tomorrow is a fresh start."
    ] },
  "control-calm": { title: "Staying Calm & Thinking First", note: {
    lesson: "Stop. Breathe. Think. A three-step pause gives the brain time to choose a good next move instead of a fast, frustrated one.",
    talk: "Walk through a hard moment together: “What happened first? What did your body feel like? What could we try next time?” Curiosity works better than blame.",
    practice: "Practice the steps when things are easy — count slowly to ten together, or play freeze dance. A skill practiced calm is a skill ready when it's hard.",
    deal: "Teach the steps (stop, breathe, think) while things are already calm, and practice a little every day — a skill rehearsed in easy moments is the one available in hard ones. Use the same three words every time so they become automatic, step in early at the first wobble rather than after the explosion, and praise every use you see, however small." },
    beats: [
      "The puzzle piece will not fit. {name} feels frustration bubbling.",
      "Stop. Breathe. Think. {name} remembers the calm-down steps.",
      "Turn the piece… turn it again… click! It fits!",
      "When a game gets hard, {name} takes a break instead of giving up.",
      "{family} practices counting to ten with {name} — slow and steady.",
      "Waiting in line for the slide, {name} breathes slowly and waits.",
      "Calm waiting makes the slide even more fun at the top!",
      "Thinking first helps {name} choose kind words, even when annoyed.",
      "A friend takes the red crayon. {name} thinks… then asks to trade.",
      "{family} notices: “You stayed calm and solved it yourself!”",
      "At school, calm thinking helps {name} finish tricky work.",
      "A quiet corner, a deep breath, a favorite stuffy — calm tools work.",
      "Staying calm is like a superpower, and {name} practices it every day.",
      "Hugs all around for a calm, thoughtful day.",
      "Goodnight, calm thinker. Your mind can rest now."
    ] },
  "habits-food": { title: "Trying New Foods", note: {
    lesson: "Trying a new food is brave, and a tiny taste counts. Some flavors are yummy right away, and some take a few tries to like.",
    talk: "Be food explorers together: “What color is it? Is it crunchy or soft? What does it smell like?” Describing a food makes tasting it feel safer.",
    practice: "Serve one new food next to foods your child already loves, with no pressure to finish it. A “no, thank you” bite is still a brave bite worth celebrating.",
    deal: "Keep one simple rule at every meal — a tiny taste of everything — and keep it the same on good days and fussy days. Serve the new food beside favorites, and don't cook a separate “safe” meal after a refusal; that teaches refusal works. Expect up to ten or fifteen calm tries before a new flavor feels friendly, and praise the brave taste, not the amount eaten." },
    beats: [
      "Dinnertime! {family} has made something new tonight.",
      "On the plate sits a green, crunchy, mysterious vegetable.",
      "“I don't think I like that,” says {name}.",
      "{family} smiles. “You don't have to love it. Just try one tiny taste.”",
      "One tiny taste… {name} touches it with the very tip of the tongue.",
      "Crunch! It is not so scary after all.",
      "A second bite — a bigger one this time!",
      "{family} cheers: “You were brave and tried something new!”",
      "Trying new foods helps {name}'s body grow strong.",
      "Some tastes are yummy right away. Some take a few tries.",
      "Today it is crunchy carrots. Tomorrow — who knows?",
      "Even a “no, thank you” bite is a brave bite.",
      "{name} is becoming a brave food explorer.",
      "Dinner is done, and {name} tried something new at the table.",
      "Goodnight, brave taster. Sweet — and healthy — dreams!"
    ] },
  "habits-bedtime": { title: "Brushing Teeth & Going to Bed", note: {
    lesson: "A bedtime routine in the same order every night helps the body get sleepy — and two minutes of brushing keeps teeth strong and sparkly.",
    talk: "Ask your child to tell you the routine in order: bath, pajamas, teeth, story, bed. Knowing the steps makes bedtime feel predictable and safe.",
    practice: "Make a picture chart of the routine together and hang it where your child can check off each step. Brush together so they can copy you for the full two minutes.",
    deal: "Same steps, same order, same time — every night, weekends too. A routine that never changes becomes a signal the body learns to trust. If your child calls out or climbs out of bed, respond the same calm, brief, slightly boring way each time: a quick reassurance and back to bed. Negotiation, excitement, or an extra story “just tonight” all teach that bedtime rules bend — and children test bending rules." },
    beats: [
      "The sun is setting. {name}'s day of playing is almost done.",
      "{family} says, “Bath time, pajamas, then teeth!”",
      "Splash, splash! Bath time is bubbly fun.",
      "Pajamas on — soft, cozy, and ready for bed.",
      "Time to brush teeth! {name} squeezes on a tiny dab of toothpaste.",
      "Brush up, brush down, brush all around — two whole minutes!",
      "Sparkly clean teeth! The sugar bugs don't stand a chance.",
      "{family} reads one story — just one — in the big cozy chair.",
      "Teddy is tucked in. The blanket is tucked in. {name} is tucked in.",
      "The moon peeks in to say goodnight.",
      "Yawns are coming. Eyes are getting heavy.",
      "“I love you,” whispers {family}. “Sleep well.”",
      "Sleeping helps {name} grow, learn, and feel happy tomorrow.",
      "The stars keep watch while {name} sleeps.",
      "Goodnight, {name}. Goodnight, teeth. Goodnight, moon."
    ] },
  "school-focus": { title: "Paying Attention & Doing Homework", note: {
    lesson: "Paying attention is a skill that grows with practice — and a quiet spot, a listening body, and work-before-play make homework much easier.",
    talk: "Ask what helps your child focus and what makes it hard. Their answers will tell you how to set up homework time at home.",
    practice: "Work in short bursts with play breaks between, and pack the school bag the night before. Finish homework first, then play — in that order, every time.",
    deal: "Homework at the same time, in the same quiet spot, every school day — work first, then play, in that order, with no “just today” exceptions. It is the predictability that removes the daily argument about when. Sit nearby at first, work in short bursts with play breaks between, and praise effort and finishing, not just right answers." },
    beats: [
      "{name} arrives at school, backpack on and ready to learn.",
      "The teacher is explaining something new. Listening ears on!",
      "A butterfly flutters past the window… but {name} brings those eyes right back.",
      "Focusing feels good — the lesson starts to make sense.",
      "Finished! {name} did the classwork — every bit of it.",
      "Homework time at home. {name} finds a quiet spot.",
      "{family} sits nearby while {name} works through each problem.",
      "One problem is tricky. {name} tries, erases, and tries again.",
      "Finished! Homework done — and done well.",
      "{family} is proud of how hard {name} worked.",
      "Work first, then play — now there is time for the ball!",
      "The next day, {name} shares what was learned with a friend.",
      "Paying attention is a skill, and {name} practices it every day.",
      "Books away, backpack packed, ready for tomorrow.",
      "Goodnight, learner. Your brain grows while you sleep."
    ] },
  "school-try": { title: "Staying Organized & Trying Hard Things", note: {
    lesson: "“I can't do it — yet.” Hard things get easier with practice, mistakes are how learning happens, and a tidy backpack makes hard mornings easier.",
    talk: "Share something that was hard for you as a child and how you learned it. Ask your child what their “yet” is right now.",
    practice: "Choose one small hard thing — laces, a puzzle, new words — and practice five minutes a day. Point out the progress, not just the finish line.",
    deal: "Use the word “yet” every time, and praise effort and strategy (“You tried a new way!”) rather than talent — children who believe skill grows with practice keep going longer. Break hard things into small steps, practice a few minutes every day, and resist rescuing too fast: doing it for them teaches that “hard” means “stop.”" },
    beats: [
      "Some things are hard at first — tying shoes, big puzzles, new words.",
      "{name} tries to tie those laces… and the loops flop down.",
      "“I can't do it yet,” says {name}. Yet is a powerful little word.",
      "{family} shows the bunny-ear trick, slowly, one step at a time.",
      "Loop, loop, pull… {name} tries again.",
      "The laces hold! {name} tied them!",
      "At school, a hard puzzle is waiting on the table.",
      "Piece by piece, mistake by mistake, {name} keeps going.",
      "The last piece clicks in. Trying hard worked.",
      "An organized backpack makes hard mornings easier.",
      "Folders here, lunch there — everything in its place.",
      "{family} says, “You didn't give up. That is what matters most.”",
      "Hard things get easier every single time {name} practices.",
      "Mistakes are not failures — they are how learning happens.",
      "Goodnight, hard worker. Tomorrow, try something new again."
    ] },
  "social-friend": { title: "Making Friends & Including Others", note: {
    lesson: "Friendship starts with a smile, a hello, and looking at someone while they talk — and inviting a left-out kid to join makes everyone's day better.",
    talk: "Ask who your child played with today, and whether anyone was playing alone. Wonder together about how that child might have felt.",
    practice: "Role-play the brave hello at home: smile, say your name, ask “Can I play too?” A rehearsed hello is a much easier hello.",
    deal: "Rehearse the brave hello at home until it feels easy, then praise every try — the trying, not the outcome. Build short, regular play times into the week so practice happens on schedule, and keep your coaching the same each time: smile, say your name, ask to join. If a hello doesn't land, name the feeling, comfort your child, and try again another day — that is resilience being built." },
    beats: [
      "At the park, {name} sees kids playing a game.",
      "Making a new friend starts with a smile and a hello.",
      "“Hi! I'm {name}. Can I play too?”",
      "“Yes!” Now the game has one more player.",
      "Looking at friends while they talk shows {name} is listening.",
      "A friend feels left out — so {name} waves them over: “Come play with us!”",
      "Including others makes the game more fun for everyone.",
      "At school, {name} saves a seat for a classmate eating alone.",
      "Sharing a favorite book starts a brand-new friendship.",
      "Friends don't always want the same game — and that is okay.",
      "Taking turns choosing the game keeps everyone happy.",
      "Kind words grow friendships like sunshine grows flowers.",
      "{family} hears all about {name}'s new friend.",
      "Brave hellos make wonderful friends.",
      "Goodnight, {name}. Tomorrow, say hello to someone new."
    ] }
};
var CUSTOM_NOTE = {
  lesson: "Every adventure teaches the same quiet lesson: small steps, taken bravely and kindly, get us where we want to go.",
  talk: "Ask your child what the hardest part of the adventure was, and what helped. Their answer is a window into how they handle real life, too.",
  practice: "Try the story's adventure in a small, safe way together this week — and praise the trying, not just the succeeding.",
  deal: "Whatever the adventure, the grown-up recipe is the same: one clear, kind rule, kept the same way every day, by every grown-up. Say it once, follow through calmly, and praise the good behavior the moment you see it — specifically and warmly. Skills grow fastest when they are practiced in calm moments, long before the hard moment arrives."
};
/* The psychology principles behind every TaleTot story — shown at the
   end of the book in the reader and in the print/download files. */
var PRINCIPLES = [
  { name: "Consistency first", text: "Children learn the rules that never change. Same words, same order, same follow-through — from every grown-up, on tired days too." },
  { name: "Why “just this once” backfires", text: "A rule that bends after enough crying teaches that crying works. Psychologists call it intermittent reinforcement, and it makes a behavior stronger, not weaker. A calm, kind, unchanging answer ends the testing sooner." },
  { name: "Positive reinforcement", text: "Behavior that gets noticed grows. Specific praise, given right away (“You put every block back!”), teaches more than correction after the fact." },
  { name: "Modeling", text: "Children copy what grown-ups do — our tones, our words, our habits — far more than what we say." },
  { name: "Co-regulation", text: "Young children borrow a grown-up's calm before they can find their own. Stay close, stay steady, and save the teaching for after the storm." },
  { name: "Name it to tame it", text: "Putting a feeling into words — mad, sad, frustrated — lowers its intensity and builds the vocabulary children need to handle the next feeling." },
  { name: "Practice when calm", text: "Skills rehearsed in easy moments are the ones available in hard moments. A little practice every day beats a lecture in a crisis." },
  { name: "Growth mindset", text: "“I can't do it — yet.” Praising effort and strategy, not talent, teaches children that ability grows with practice, and builds real persistence." }
];
function customBeats(idea) {
  return [
    "{name} has a big idea today: " + idea + ".",
    "It looks exciting — and maybe a little bit tricky.",
    "{family} believes in {name}: “You can learn this, step by step.”",
    "The first try is wobbly. That is how every new skill starts.",
    "{name} takes a deep breath and tries again.",
    "A friend cheers from the side: “You've got this!”",
    "Step by step, {name} is getting better at it.",
    "Uh-oh — a hard part! {name} stops, thinks, and finds a way.",
    "{family} is never far away, ready with a smile.",
    "Look at that! {name} did a part of it all alone!",
    "Practice makes the tricky parts feel smaller and smaller.",
    "{name} shows {family} the new skill, beaming with pride.",
    "“I did it!” says {name}. “I really did it!”",
    "Trying hard things makes {name} brave and strong.",
    "And this is only the beginning of {name}'s adventures."
  ];
}

/* ================= NEW STORIES (December 2026) =================
   {elder} is the name the family calls the older relative. */
STORIES["memory-loss"] = { title: "When {elder} Forgets", elder: true, note: {
  lesson: "A person can forget names, words and days and still be loved, and still love you. None of it is the child's fault.",
  talk: "Ask: “What do you like doing with {elder}?” and “Is anything confusing or scary?” Answer simply and truthfully. “I don't know” is a fine answer.",
  practice: "Pick one small thing they can do together, such as looking at photos, singing or holding hands. Stop while it is still going well.",
  deal: "Tell the truth in small pieces: “{elder} has an illness that makes it hard to remember.” Say plainly that it is not catching and nobody caused it. Let your child take a break whenever they need one. An adult should always stay nearby, because caring for {elder} is a grown-up's job." },
  beats: [
    "{name} loves {elder}, and {elder} loves {name}.",
    "They build, they laugh, and they make up silly songs.",
    "But lately, {elder} forgets things.",
    "One day, {elder} called {name} by the wrong name.",
    "{name} felt mixed up inside. A little sad, and a little mad.",
    "“Did I do something wrong?” asked {name}.",
    "{family} said, “No. You did nothing wrong. {elder}'s brain is sick, and that makes remembering hard.”",
    "“You can't catch it, and nobody caused it.”",
    "{name} took a slow, deep breath.",
    "The next day, {name} said, “Hi, {elder}! It's me, {name}.”",
    "They stacked the blocks. {elder} hummed their silly song.",
    "{elder} asked the same question again. {name} answered again.",
    "Some days are hard. On hard days, {name} can take a break or ask for a hug.",
    "{elder} may forget a name. The love is still there.",
    "Goodnight, {name}. Goodnight, {elder}. You are loved."
  ] };
STORIES["dentist"] = { title: "A Brave Visit to the Dentist", note: {
  lesson: "New places feel easier when you know what will happen. Being brave can mean feeling nervous and going anyway.",
  talk: "Ask: “What do you think the dentist will do?” Fix any scary guesses with simple facts, and let your child ask anything.",
  practice: "Play dentist at home. Take turns lying back, opening wide and counting teeth out loud.",
  deal: "Tell your child the day before, in one calm sentence. Don't promise that nothing will hurt. Say, “The dentist will tell you what happens next, and I will be with you.” Afterward, praise what they did: “You opened wide even though you felt nervous.”" },
  beats: [
    "Today {name} is going to visit the dentist.",
    "First, {name} brushes up, down and all around.",
    "{name} feels a little nervous. That is okay.",
    "“What will the dentist do?” asks {name}.",
    "{family} says, “The dentist will count your teeth and help keep them strong.”",
    "{name} practices at home. Open wide! One, two, three…",
    "Teddy practices too. What a good patient!",
    "It is time to go. {name} waves goodbye to the house.",
    "The dentist's helper says hello. {name} says hello back.",
    "The big chair goes up, up, up!",
    "{name} breathes in slowly, and breathes out slowly.",
    "Open wide! The dentist counts every tooth.",
    "All done! {name} did it.",
    "{family} says, “You felt nervous, and you did it anyway.”",
    "Goodnight, {name}. Goodnight, strong teeth."
  ] };
STORIES["first-day"] = { title: "My First Day of School", note: {
  lesson: "It is okay to feel excited and nervous at once. Grown-ups say goodbye, and grown-ups come back.",
  talk: "Ask: “What are you looking forward to? What feels hard?” Listen first, before you fix anything.",
  practice: "Make up a goodbye together, such as two hugs and a wave. Practice it at home before the first day.",
  deal: "Keep goodbyes short, warm and the same every day. Don't slip away without saying goodbye, because that makes the next morning harder. Say when you will be back in words your child understands: “I'll be here after story time.”" },
  beats: [
    "Today is a big day. {name} is starting school!",
    "Backpack on. Shoes on. {name} is ready.",
    "{name} feels excited and nervous, both at once.",
    "{family} says, “Lots of children feel that way today.”",
    "A big hug, a special wave, and it is time to say goodbye.",
    "“I will come back,” {name} remembers. “They always come back.”",
    "The teacher smiles. “Good morning, {name}!”",
    "There are blocks to build and puzzles to finish.",
    "{name} sees someone playing alone. “Want to play with me?”",
    "Now there are two builders, and one very tall tower.",
    "When {name} misses home, a slow, deep breath helps.",
    "{name} raises a hand and answers a question!",
    "And look who is here! {family} came back, just like always.",
    "“I made a friend,” says {name}. “Can I go again?”",
    "Goodnight, {name}. Tomorrow you will know the way."
  ] };
STORIES["saying-sorry"] = { title: "Saying Sorry and Making It Right", note: {
  lesson: "Everyone makes mistakes. A real sorry has three parts: say what happened, say sorry, and help fix it.",
  talk: "Tell your child about a time you had to say sorry. Then ask, “What helps you feel better when someone hurts your feelings?”",
  practice: "Use the three steps at home, and let your child hear grown-ups use them too: “I shouted. I'm sorry. Let's try again.”",
  deal: "Wait until everyone is calm. A sorry forced in the middle of a storm teaches words without meaning. Then ask, “What could you do to help?” Separate the child from the mistake: “That was not a kind choice,” never “You are bad.” Once it is fixed, let it be finished." },
  beats: [
    "{name} and a friend are building the tallest tower ever.",
    "“I want the last block!” Both hands grab it.",
    "Crash! The whole tower comes tumbling down.",
    "The friend looks sad. {name} feels bad inside.",
    "It is hard to say sorry when your feelings are so big.",
    "{name} takes a slow breath and thinks.",
    "{family} asks, “What could you do to help?”",
    "“I grabbed the block,” says {name}. “I'm sorry.”",
    "“Can I help you build it again?”",
    "Block by block, the tower goes back up.",
    "This time, they take turns with the very last block.",
    "“Thank you for fixing it with me,” says the friend.",
    "{name} feels lighter. Making it right feels good.",
    "Everyone makes mistakes. Kind people help fix them.",
    "Goodnight, {name}. Tomorrow is a brand-new day."
  ] };

STORIES["new-baby"] = { title: "Still Special: A Story About a New Baby", note: {
  lesson: "Love is not a pie that runs out. A child can be jealous of a baby and love the baby, too.",
  talk: "Ask: “What is fun about the baby? What is hard?” Welcome the hard answers. “Sometimes you wish it was just us. That makes sense.”",
  practice: "Give your child ten minutes alone with you every day. Let them choose the game, and give that time a special name.",
  deal: "Try not to blame the baby. Say “My hands are full. I'll come in two minutes,” instead of “I can't, the baby needs me.” Praise gentle hands the moment you see them. Going back to baby talk or accidents is common for a while, so stay calm. Never leave a young child alone with a baby." },
  beats: [
    "{name} has big news. There is a new baby in the family!",
    "The baby is very small, and the baby is very loud.",
    "Everyone wants to see the baby.",
    "“Play with me!” says {name}. But the baby needs a new diaper.",
    "{name} feels a hot, grumpy feeling inside.",
    "“Do you still love me?” asks {name}.",
    "{family} says, “I love you just as much as ever. Love grows.”",
    "“You can feel jealous. You can tell me anytime.”",
    "{name} takes a slow, deep breath.",
    "Now it is special time, just for {name}. What will we play?",
    "They build a tower, and nobody has to hurry.",
    "Later, {name} sings the baby a quiet little song.",
    "“You used such a soft voice,” says {family}. “Thank you.”",
    "The baby is new. {name} is still {name}, and still so loved.",
    "Goodnight, baby. Goodnight, {name}."
  ] };
STORIES["screen-time"] = { title: "When Screen Time Is Over", note: {
  lesson: "Stopping something fun is hard for everyone. It gets easier when the ending is the same every time.",
  talk: "Ask: “What does your body feel like when the screen goes off?” Then make a list together of things that are fun without one.",
  practice: "Practice the ending when nobody is upset: a warning, a goodbye, and a choice of what comes next.",
  deal: "Decide the limit before the screen goes on, and say it out loud. Give a warning near the end, then follow through every time. If crying earns more minutes, crying will grow. Offer two choices for what comes next. Put your own phone away too, because children copy what we do." },
  beats: [
    "{name} is watching a favorite show.",
    "“Two more minutes,” says {family}.",
    "The show is so good! {name} does not want it to end.",
    "“Time is up. Let's say goodbye to the screen.”",
    "“No! One more!” {name} feels very mad.",
    "{family} says, “It is hard to stop something fun.”",
    "“The screen is all done for today. I will help you.”",
    "{name} breathes in, and breathes out.",
    "“Bye-bye, screen!” Click. {name} did it!",
    "Now what? Blocks or puzzles? {name} gets to choose.",
    "Up, up, up goes a tower as tall as a castle.",
    "Outside, there are clouds to look at and games to play.",
    "“You turned it off, even though it was hard,” says {family}.",
    "{name} feels proud. There is so much to do!",
    "Goodnight, screen. Goodnight, {name}."
  ] };

/* One-line versions of the eight ideas, for the printed book. */
var PRINCIPLES_SHORT = [
  ["Be consistent.", "Same words, same follow-through, from every grown-up."],
  ["Avoid “just this once.”", "A rule that bends after crying teaches that crying works."],
  ["Praise the good.", "Be specific, and say it right away: “You put every block back!”"],
  ["Show them how.", "Children copy what we do more than what we say."],
  ["Lend them your calm.", "Stay close and steady. Teach after the storm has passed."],
  ["Name the feeling.", "“You look frustrated.” Words help a big feeling shrink."],
  ["Practice when calm.", "A little practice on easy days helps on hard days."],
  ["Add the word “yet.”", "“I can't do it yet.” Praise trying, not talent."]
];

/* Stories are written for one grown-up. When the family is more than
   one person (“Mom and Dad”), the verb has to change to match. */
var PLURAL_VERBS = { is: "are", has: "have", believes: "believe", calls: "call", cheers: "cheer", gives: "give",
  hears: "hear", kneels: "kneel", makes: "make", notices: "notice", practices: "practice", reads: "read",
  says: "say", sees: "see", shows: "show", sits: "sit", smiles: "smile", stays: "stay", asks: "ask" };
function familyIsPlural() { return /\s(and|&)\s|,/.test(familyLabel()); }

/* ================= TODDLER WORDS (ages 1 to 3) =================
   One short line for each page, in the same order as the longer story,
   so every line goes with the same picture. */
var TODDLER = {
  "manners-tidy": [
    "{name} plays with blocks. Red! Blue! Yellow!", "Uh-oh! Time to clean up.", "{family} can help {name}.", "In you go, Teddy! Night-night!", "Blocks go up, up, up.", "Where is the ball? There it is!", "Clean up, clean up! We sing a song.", "One more toy. {name} can do it!", "Look! The floor is all clean.", "High five, {family}!", "Good job, {name}!", "All the toys are home.", "{name} did it! Hooray!", "Now we rest.", "Night-night, toys. Night-night, {name}."],
  "manners-please": [
    "{name} wants a snack. Yum!", "“More, please!”", "{family} smiles at {name}.", "“Thank you!” says {name}.", "{name} wants the ball. “Ball, please!”", "Swing, swing! “Thank you, friend!”", "No grabbing. We say please.", "Sometimes we wait. That's okay.", "“Please” makes {family} happy.", "Please! Thank you! Hello, friends!", "Kind words feel warm, like the sun.", "Peas, please! Thank you!", "“Please, Teddy. Thank you, Teddy!”", "A big hug for {name}!", "Night-night, {name}. Thank you for today."],
  "manners-listen": [
    "{family} calls, “{name}! Shoes on!”", "{name} stops. {name} listens.", "One shoe. Two shoes. All done!", "At the park, we stop and listen.", "{family} reads. {name} listens.", "Listen! The teacher is talking.", "The puzzle is so much fun!", "Stop. Listen. The puzzle can wait.", "“Good listening, {name}!”", "Now we can play!", "Friends listen, too.", "Eyes look. Ears listen.", "{name} has good listening ears.", "A big hug for {name}!", "Night-night, listening ears. Night-night, {name}."],
  "manners-share": [
    "{name} builds a tower. So tall!", "Hello, friend! Want to play?", "We build it up, up, up!", "One ball. Two friends.", "{name} waits. It is hard to wait!", "“Your turn!” says {name}.", "{family} sees {name} share. Hooray!", "Teddy gets a turn, too.", "We play together.", "One piece for you. One piece for me.", "Soft hands. Kind hands.", "Sharing is fun!", "Yay, {name}! Yay, friends!", "{name} has a happy heart.", "Night-night, {name}. Night-night, friends."],
  "control-store-toy": [
    "{name} is at the store. Let's go!", "Look! So many toys!", "Wow! {name} sees a toy.", "“I want it! Please?”", "{family} says, “Not today.”", "Oh no. {name} is sad.", "{name} wants to cry. That's okay.", "Breathe in. Breathe out.", "Click! We take a picture of the toy.", "Hold hands. Walk, walk, walk.", "Bye-bye, toy!", "All done! {name} helped.", "“Good job, {name}!”", "Home again! {name} plays with toys.", "{name} feels happy now."],
  "control-tantrums": [
    "{name} builds a tower. Up, up, up!", "Crash! It all falls down.", "Oh no! {name} is mad.", "{name} wants to yell. So mad!", "“I am here,” says {family}.", "Stomp, stomp! Roar like a lion!", "Breathe in. Breathe out.", "“I am mad,” says {name}.", "A big hug feels good.", "One block. Two blocks. Up again!", "Mad is okay. We don't hit.", "{name} hugs Teddy.", "“You did it, {name}!”", "The mad is all gone.", "Night-night, {name}. I love you so much."],
  "control-calm": [
    "Push, push! The piece won't go in.", "Stop. Breathe in. Breathe out.", "Turn it. Click! It fits!", "Too hard? Take a rest.", "{family} can count with {name}. One, two, three!", "{name} waits for the slide.", "My turn! Whee!", "{name} uses kind words.", "The red one is gone. “Can we trade?”", "“Good job, {name}!”", "{name} tries and tries.", "A quiet spot. A soft Teddy.", "Breathe in. Breathe out. So calm.", "Hugs for {name}!", "Time to rest, {name}. Night-night."],
  "habits-food": [
    "Yum, yum! Time for dinner.", "Look! What is that? It's green!", "“No, no,” says {name}.", "“Just one little taste,” says {family}.", "Lick, lick. Hmm!", "Crunch, crunch, crunch!", "One more bite!", "“Yay, {name}! You tried it!”", "Good food helps {name} grow.", "Do you like it? Try it again soon.", "Crunchy carrots! Crunch, crunch!", "One little bite is brave.", "{name} tries new foods!", "All done! Yum, yum.", "Night-night, full tummy. Night-night, {name}."],
  "habits-bedtime": [
    "Bye-bye, sun! The day is done.", "“Bath time!” says {family}.", "Splash, splash! Pop, pop, bubbles!", "Pajamas on. So soft!", "Here is the toothbrush. Open wide!", "Brush, brush, brush!", "Look! Shiny teeth!", "One book with {family}.", "Teddy is in bed. {name} is in bed.", "Hello, moon!", "Yawn! {name} is sleepy.", "“I love you,” says {family}.", "Shh. {name} is sleeping.", "Twinkle, twinkle, little stars.", "Night-night, teeth. Night-night, {name}."],
  "school-focus": [
    "Hello, school! {name} is here.", "Shh! Time to listen.", "Look! A butterfly! Now look back.", "{name} looks and listens.", "All done! Good work!", "Home again. Time to sit and draw.", "{family} sits with {name}.", "Oops! Try again.", "Hooray! {name} did it!", "“Good job, {name}!”", "Now we play ball!", "{name} shows a friend.", "Eyes look. Ears listen.", "Books go in the bag.", "Night-night, books. Night-night, {name}."],
  "school-try": [
    "Shoes are hard. Puzzles are hard.", "Oops! The laces fall down.", "“I can't do it yet!”", "{family} can show {name} how.", "Loop, loop, pull!", "Look! {name} did it!", "A big puzzle! Let's try.", "One piece. One more piece.", "Click! All done!", "What goes in the bag?", "Lunch goes in. Book goes in.", "“You tried and tried!” says {family}.", "Try again! {name} can do it.", "Oops is okay!", "Night-night, {name}. You worked hard."],
  "social-friend": [
    "Look! Kids are playing.", "Smile! Wave! Say hello!", "“Hi! I am {name}!”", "“Come play!” Hooray!", "{name} looks at a friend and smiles.", "One friend is sad. “Come play with us!”", "We all play together.", "“Sit with me!” says {name}.", "One book. Two friends.", "You like the ball. I like the blocks.", "Your turn. Now my turn!", "Kind words make friends happy.", "{name} tells {family}, “I have a friend!”", "Hello, hello, hello!", "Night-night, {name}. Night-night, friend."],
  "memory-loss": [
    "{name} loves {elder}. {elder} loves {name}.", "We play. We sing. We laugh!", "Sometimes, {elder} forgets a word or two.", "{elder} forgot {name}'s name. Oh!", "{name} feels sad.", "“Was it me?” asks {name}.", "{family} says, “No, no. {elder} is sick.”", "“You did nothing wrong.”", "Breathe in. Breathe out.", "“Hi, {elder}! I am {name}!”", "We stack the blocks. We sing our song.", "{elder} asks again. {name} tells {elder} again.", "{name} feels sad? Time for a hug.", "{elder} forgets. We still love {elder}.", "Night-night, {elder}. Night-night, {name}."],
  "dentist": [
    "{name} is going to the dentist!", "Brush, brush, brush!", "{name} feels a little scared. That's okay.", "“What will we do?” asks {name}.", "{family} says, “The dentist counts your teeth.”", "Open wide! One, two, three!", "Open wide, Teddy!", "Bye-bye, house! Time to go.", "“Hello, {name}!” “Hello!”", "The chair goes up, up, up!", "Breathe in. Breathe out.", "Open wide! Count the teeth!", "All done! {name} did it!", "“You were so brave, {name}!”", "Night-night, teeth. Night-night, {name}."],
  "first-day": [
    "{name} is going to school!", "Bag on. Shoes on. Let's go!", "{name} feels happy. {name} feels shy.", "{family} says, “That's okay.”", "Big hug! Bye-bye!", "{family} will come back.", "“Hello, {name}!” says the teacher.", "Look! Blocks and puzzles!", "“Play with me!” says {name}.", "Up, up, up goes the tower!", "Miss home? Breathe in. Breathe out.", "“Me! Me!” {name} knows!", "Look! {family} came back!", "{name} has a new friend.", "Night-night, school. Night-night, {name}."],
  "new-baby": [
    "A new baby! Hello, baby!", "Waa, waa! The baby is loud.", "Everyone looks at the baby.", "“Play with me!” says {name}.", "{name} feels mad. {name} feels sad.", "“Do you love me?” asks {name}.", "“Yes, yes, yes!” says {family}.", "“You can tell me how you feel.”", "Breathe in. Breathe out.", "Now it is {name}'s special time!", "Up, up, up goes the tower.", "Shh! {name} sings to the baby.", "Soft voice. Good job, {name}!", "We love the baby. We love {name}!", "Night-night, baby. Night-night, {name}."
  ],
  "screen-time": [
    "{name} likes the show.", "“Almost done,” says {family}.", "Oh no! {name} wants more.", "“All done. Bye-bye, screen!”", "“No, no, no!” {name} is mad.", "“It is hard to stop,” says {family}.", "“I will help you.”", "Breathe in. Breathe out.", "Click! Bye-bye, screen!", "Blocks or puzzles? {name} picks!", "Up, up, up! So tall!", "Let's go outside!", "“You did it, {name}!”", "Hooray for {name}!", "Night-night, screen. Night-night, {name}."
  ],
  "saying-sorry": [
    "{name} and a friend build a tower.", "“Mine!” “No, mine!”", "Crash! It all falls down.", "The friend is sad. {name} is sad.", "It is hard to say sorry.", "Breathe in. Breathe out.", "“Can you help?” asks {family}.", "“I'm sorry,” says {name}.", "“Let's build it again!”", "One block. Two blocks. Up, up, up!", "Your turn. My turn.", "“Thank you!” says the friend.", "{name} feels happy now.", "Oops! We can fix it.", "Night-night, {name}. Night-night, friend."]
};
function toddlerCustomBeats(idea) {
  return [
    "{name} has a big idea: " + idea + ".", "Hmm! What do we do?", "{family} can help {name}.", "Let's try! Oops!", "Breathe in. Try again.", "“Go, {name}, go!”", "A little more. A little more.", "Uh-oh! This part is hard.", "{family} smiles at {name}.", "Look! {name} did a little bit!", "Again! Again!", "“Look at me!” says {name}.", "“I did it!” Hooray!", "{name} is so brave.", "Night-night, {name}. What a big day!"
  ];
}
