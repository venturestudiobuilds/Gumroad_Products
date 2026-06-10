/* =========================================================
   MindPalace — prototype logic
   Front-end only. Demo data. School-safe.
   ========================================================= */

/* ----------------------------------------------------------
   1. PALACE DATA  (topic → rooms → clickable memory anchors)
   Each anchor pairs a vivid visual scene with a fact, so the
   learner remembers the scene and recalls the knowledge.
---------------------------------------------------------- */
const PALACE = {
  topic: "The Human Body",
  rooms: [
    {
      id: "heart",
      name: "The Heart Room",
      icon: "❤️",
      tagline: "The pump that never rests.",
      glow: "rgba(255,107,129,0.30)",
      tint: "rgba(255,107,129,0.20)",
      objects: [
        { x: 28, y: 42, emoji: "🚚", glow: "#ff6b81", label: "Red delivery truck",
          title: "Blood carries oxygen",
          anchor: "A bright red delivery truck races a loop through the room, dropping off oxygen parcels at every door.",
          body: "Red blood cells act like delivery trucks — they pick up oxygen in the lungs and carry it to every cell in the body, then haul carbon dioxide back." },
        { x: 60, y: 30, emoji: "🥁", glow: "#ff8da0", label: "Drum",
          title: "The heart beats ~100,000 times a day",
          anchor: "A steady drum thumps in the corner — lub-dub, lub-dub — never stopping, day or night.",
          body: "Your heart beats around 100,000 times every day, pumping about 7,500 litres of blood. It is a muscle roughly the size of your fist." },
        { x: 75, y: 58, emoji: "🚪", glow: "#ffd0d8", label: "Four doors",
          title: "The heart has four chambers",
          anchor: "Four swinging saloon doors — two up, two down — let blood through one way only.",
          body: "The heart has four chambers: two atria (top) and two ventricles (bottom). Valves act as one-way doors so blood never flows backwards." },
        { x: 44, y: 66, emoji: "🛣️", glow: "#ff6b81", label: "Two-lane road",
          title: "Two circuits of blood",
          anchor: "A two-lane road splits the floor: one lane to the lungs, one lane to the body.",
          body: "Blood travels two loops — the pulmonary circuit (heart ↔ lungs to collect oxygen) and the systemic circuit (heart ↔ body to deliver it)." }
      ]
    },
    {
      id: "brain",
      name: "The Brain Room",
      icon: "🧠",
      tagline: "Mission control for everything.",
      glow: "rgba(139,123,255,0.32)",
      tint: "rgba(139,123,255,0.22)",
      objects: [
        { x: 30, y: 35, emoji: "🎛️", glow: "#8b7bff", label: "Control desk",
          title: "The brain controls the body",
          anchor: "A glowing mission-control desk covered in levers runs every muscle and breath from one chair.",
          body: "The brain sends and receives signals through the nervous system, controlling movement, breathing, heartbeat, senses and thought — often without you noticing." },
        { x: 64, y: 30, emoji: "🗄️", glow: "#a594ff", label: "Filing cabinet",
          title: "Memories are stored in the brain",
          anchor: "A vast filing cabinet labelled 'Today', 'Last year', 'Forever' stretches up the wall.",
          body: "The hippocampus helps turn short-term experiences into long-term memories. (Memory palaces work by giving those files a place to live.)" },
        { x: 72, y: 62, emoji: "⚡", glow: "#c9b8ff", label: "Lightning wires",
          title: "Neurons fire at high speed",
          anchor: "Sparks of lightning leap between glowing wires criss-crossing the ceiling.",
          body: "Around 86 billion neurons pass electrical and chemical signals. Messages can travel faster than 100 metres per second." },
        { x: 40, y: 64, emoji: "🌗", glow: "#8b7bff", label: "Two halves",
          title: "Two hemispheres",
          anchor: "A glowing moon split into two halves hovers over the desk, each half lighting different machines.",
          body: "The brain has left and right hemispheres connected by the corpus callosum. They share work — language, logic, creativity and spatial awareness." }
      ]
    },
    {
      id: "lungs",
      name: "The Lungs Room",
      icon: "🫁",
      tagline: "Where air becomes life.",
      glow: "rgba(79,209,197,0.30)",
      tint: "rgba(79,209,197,0.20)",
      objects: [
        { x: 32, y: 38, emoji: "🎈", glow: "#4fd1c5", label: "Pair of balloons",
          title: "Lungs inflate and deflate",
          anchor: "Two giant balloons swell and shrink in the centre of the room with every breath.",
          body: "The lungs expand to draw in air and shrink to push it out. The diaphragm, a dome-shaped muscle below them, powers each breath." },
        { x: 66, y: 34, emoji: "🔄", glow: "#6fe0d6", label: "Swap machine",
          title: "Gas exchange happens here",
          anchor: "A swap machine trades silver oxygen coins for dark carbon-dioxide coins, over and over.",
          body: "In tiny air sacs called alveoli, oxygen passes into the blood and carbon dioxide passes out — this swap is called gas exchange." },
        { x: 74, y: 60, emoji: "🌳", glow: "#4fd1c5", label: "Upside-down tree",
          title: "Airways branch like a tree",
          anchor: "An upside-down tree grows from the ceiling, branches splitting smaller and smaller.",
          body: "The windpipe (trachea) splits into bronchi, then bronchioles, ending in ~300 million alveoli — a branching tree that hugely increases surface area." },
        { x: 42, y: 64, emoji: "🧮", glow: "#8fe9e0", label: "Counter",
          title: "~22,000 breaths a day",
          anchor: "A clicking tally counter on the wall ticks up with every balloon breath.",
          body: "An average person breathes around 22,000 times a day, moving roughly 11,000 litres of air — usually without thinking about it." }
      ]
    },
    {
      id: "skeleton",
      name: "The Skeleton Room",
      icon: "🦴",
      tagline: "The frame that holds you up.",
      glow: "rgba(233,196,106,0.30)",
      tint: "rgba(233,196,106,0.20)",
      objects: [
        { x: 30, y: 36, emoji: "🏗️", glow: "#e9c46a", label: "Scaffolding",
          title: "Bones give the body structure",
          anchor: "Golden scaffolding rises through the room, holding the whole building upright.",
          body: "The skeleton is the body's frame. It supports your shape, lets you stand, and gives muscles something to pull against so you can move." },
        { x: 64, y: 32, emoji: "🔢", glow: "#f0d488", label: "Number 206",
          title: "Adults have 206 bones",
          anchor: "A glowing neon '206' buzzes on the back wall like a scoreboard.",
          body: "An adult skeleton has 206 bones. Babies are born with about 300 — many fuse together as they grow." },
        { x: 74, y: 60, emoji: "🛡️", glow: "#e9c46a", label: "Shield cage",
          title: "Bones protect organs",
          anchor: "A shield-shaped cage snaps shut around a glowing heart and lungs.",
          body: "The ribcage protects the heart and lungs, and the skull protects the brain. Bone is a tough, living armour." },
        { x: 42, y: 64, emoji: "🏭", glow: "#f5e0a0", label: "Tiny factory",
          title: "Bones make blood cells",
          anchor: "A miniature factory hums inside the bones, stamping out fresh red discs.",
          body: "Bone marrow inside larger bones produces red and white blood cells — so your skeleton helps make the very blood your heart pumps." }
      ]
    }
  ]
};

/* ----------------------------------------------------------
   2. STATE
---------------------------------------------------------- */
const found = new Set();                 // ids like "heart:0"
let currentRoomIndex = 0;
const totalAnchors = PALACE.rooms.reduce((n, r) => n + r.objects.length, 0);

const anchorId = (roomId, i) => `${roomId}:${i}`;
const roomFoundCount = (room) =>
  room.objects.filter((_, i) => found.has(anchorId(room.id, i))).length;

/* ----------------------------------------------------------
   3. DOM HELPERS
---------------------------------------------------------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
};

/* ----------------------------------------------------------
   4. SCREEN NAVIGATION
---------------------------------------------------------- */
function showScreen(name) {
  $$(".screen").forEach((s) => s.classList.toggle("screen--active", s.dataset.screen === name));
  $$(".topnav-btn").forEach((b) => b.classList.toggle("active", b.dataset.nav === name));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name === "hall") renderHall();
  if (name === "recall") renderQuiz();
}

document.addEventListener("click", (e) => {
  const nav = e.target.closest("[data-nav]");
  if (nav) {
    const dest = nav.dataset.nav;
    if (dest === "room") return;
    showScreen(dest);
  }
});
$(".brand").addEventListener("keydown", (e) => { if (e.key === "Enter") showScreen("landing"); });

/* ----------------------------------------------------------
   5. ENTRANCE HALL — room doors
---------------------------------------------------------- */
function renderHall() {
  const grid = $("#hallGrid");
  grid.innerHTML = "";
  PALACE.rooms.forEach((room, idx) => {
    const fc = roomFoundCount(room);
    const done = fc === room.objects.length;
    const door = el("button", "door");
    door.style.setProperty("--door-glow", room.glow);
    door.innerHTML = `
      <span class="door-icon">${room.icon}</span>
      <span class="door-name">${room.name}</span>
      <span class="door-tag">${room.tagline}</span>
      <span class="door-foot">
        <span class="door-anchors">${fc}/${room.objects.length} anchors found</span>
        <span class="door-status ${done ? "done" : "todo"}">${done ? "✓ Explored" : "Explore"}</span>
      </span>
      <span class="door-enter">Enter →</span>`;
    door.addEventListener("click", () => enterRoom(idx));
    grid.appendChild(door);
  });
}

/* ----------------------------------------------------------
   6. ROOM WALKTHROUGH
---------------------------------------------------------- */
function enterRoom(idx) {
  currentRoomIndex = (idx + PALACE.rooms.length) % PALACE.rooms.length;
  const room = PALACE.rooms[currentRoomIndex];

  $("#roomIcon").textContent = room.icon;
  $("#roomName").textContent = room.name;
  $("#roomTagline").textContent = room.tagline;

  const scene = $("#roomScene");
  scene.style.setProperty("--room-tint", room.tint);

  // remove old objects (keep depth layer)
  $$(".object", scene).forEach((o) => o.remove());

  room.objects.forEach((obj, i) => {
    const id = anchorId(room.id, i);
    const node = el("button", "object" + (found.has(id) ? " found" : ""));
    node.style.left = obj.x + "%";
    node.style.top = obj.y + "%";
    node.style.setProperty("--obj-glow", obj.glow);
    node.style.animationDelay = (i * 0.6) + "s";
    node.innerHTML = `
      <span class="object-bubble">${obj.emoji}<span class="object-check">✓</span></span>
      <span class="object-label">${obj.label}</span>`;
    node.addEventListener("click", () => openFact(room, i));
    scene.appendChild(node);
  });

  updateRoomProgress();
  renderMinimap();
  showScreen("room");
  $$(".topnav-btn").forEach((b) => b.classList.toggle("active", b.dataset.nav === "hall"));
}

function updateRoomProgress() {
  const room = PALACE.rooms[currentRoomIndex];
  const fc = roomFoundCount(room);
  $("#roomProgressText").textContent = `${fc} / ${room.objects.length} anchors`;
  $("#roomBarFill").style.width = (fc / room.objects.length * 100) + "%";
}

function renderMinimap() {
  const list = $("#minimapList");
  list.innerHTML = "";
  PALACE.rooms.forEach((room, idx) => {
    const done = roomFoundCount(room) === room.objects.length;
    const item = el("li", "minimap-item" + (idx === currentRoomIndex ? " active" : "") + (done ? " complete" : ""));
    item.innerHTML = `<span class="minimap-emoji">${room.icon}</span><span>${room.name.replace("The ", "")}</span><span class="minimap-dot"></span>`;
    item.addEventListener("click", () => enterRoom(idx));
    list.appendChild(item);
  });
}

$("#prevRoom").addEventListener("click", () => enterRoom(currentRoomIndex - 1));
$("#nextRoom").addEventListener("click", () => enterRoom(currentRoomIndex + 1));

/* ----------------------------------------------------------
   7. FACT CARD MODAL
---------------------------------------------------------- */
let modalRoom = null;
let modalIndex = 0;

function openFact(room, i) {
  modalRoom = room;
  modalIndex = i;
  const obj = room.objects[i];
  const id = anchorId(room.id, i);
  const isNew = !found.has(id);

  $("#factEmoji").textContent = obj.emoji;
  $("#factTitle").textContent = obj.title;
  $("#factAnchor").textContent = obj.anchor;
  $("#factBody").textContent = obj.body;
  $("#factAnchorTag").textContent = obj.label;

  found.add(id);
  $("#factDiscovered").textContent = isNew ? "✓ Anchor saved to memory" : "✓ Already in your memory";

  $("#modalOverlay").hidden = false;
  document.body.style.overflow = "hidden";

  // reflect in scene + progress
  const node = $$(".object")[i];
  if (node) node.classList.add("found");
  updateRoomProgress();
  updateGlobalProgress();
  renderMinimap();
  if (isNew) toast("🧠", `Anchor saved · ${found.size}/${totalAnchors}`);
}

function closeFact() {
  $("#modalOverlay").hidden = true;
  document.body.style.overflow = "";
}

$("#factClose").addEventListener("click", closeFact);
$("#modalOverlay").addEventListener("click", (e) => { if (e.target === $("#modalOverlay")) closeFact(); });
$("#factNext").addEventListener("click", () => {
  const next = (modalIndex + 1) % modalRoom.objects.length;
  openFact(modalRoom, next);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeFact(); });

/* ----------------------------------------------------------
   8. GLOBAL PROGRESS RING
---------------------------------------------------------- */
function updateGlobalProgress() {
  $("#progressCount").textContent = found.size;
  $("#progressTotal").textContent = totalAnchors;
  const circ = 2 * Math.PI * 14; // 88
  $("#ringFill").style.strokeDashoffset = circ * (1 - found.size / totalAnchors);
}

/* ----------------------------------------------------------
   9. RECALL QUIZ  (built from the anchors you've discovered)
---------------------------------------------------------- */
let quizQuestions = [];
let quizPos = 0;
let quizScore = 0;

function buildQuiz() {
  // Only quiz on discovered anchors, so recall mirrors the walkthrough.
  const pool = [];
  PALACE.rooms.forEach((room) => {
    room.objects.forEach((obj, i) => {
      if (found.has(anchorId(room.id, i))) pool.push({ room, obj });
    });
  });

  const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 5);
  return shuffled.map(({ room, obj }) => {
    // distractor facts from other anchors
    const others = [];
    PALACE.rooms.forEach((r) => r.objects.forEach((o) => { if (o.title !== obj.title) others.push(o.title); }));
    const distractors = others.sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...distractors, obj.title].sort(() => Math.random() - 0.5);
    return {
      scene: obj.emoji,
      question: `In the ${room.name}, the "${obj.label}" was your memory anchor. What fact did it hold?`,
      options,
      answer: obj.title
    };
  });
}

function renderQuiz() {
  const card = $("#quizCard");

  if (found.size < 3) {
    card.innerHTML = `
      <div class="quiz-locked">
        <span class="lock-emoji">🔒</span>
        <p>Discover at least <strong>3 memory anchors</strong> in the palace to unlock recall mode.</p>
        <p style="margin:14px 0 20px;color:var(--ink-mute)">You've found ${found.size} so far.</p>
        <button class="btn btn--primary" data-nav="hall">Enter the palace →</button>
      </div>`;
    return;
  }

  quizQuestions = buildQuiz();
  quizPos = 0;
  quizScore = 0;
  paintQuestion();
}

function paintQuestion() {
  const card = $("#quizCard");
  if (quizPos >= quizQuestions.length) return paintResult();

  const q = quizQuestions[quizPos];
  const dots = quizQuestions.map((_, i) =>
    `<span class="quiz-dot ${i < quizPos ? "done" : i === quizPos ? "current" : ""}"></span>`).join("");

  card.innerHTML = `
    <div class="quiz-progress">${dots}</div>
    <p class="quiz-q-num">Recall ${quizPos + 1} of ${quizQuestions.length}</p>
    <div class="quiz-scene">${q.scene}</div>
    <h3 class="quiz-question">${q.question}</h3>
    <div class="quiz-options">
      ${q.options.map((o) => `<button class="quiz-option">${o}</button>`).join("")}
    </div>
    <div class="quiz-feedback" id="quizFeedback"></div>
    <div class="quiz-foot"><button class="btn btn--primary" id="quizNext" style="display:none">Next →</button></div>`;

  $$(".quiz-option", card).forEach((btn) => {
    btn.addEventListener("click", () => answerQuestion(btn, q));
  });
}

function answerQuestion(btn, q) {
  const correct = btn.textContent === q.answer;
  $$(".quiz-option").forEach((b) => {
    b.disabled = true;
    if (b.textContent === q.answer) b.classList.add("correct");
    else if (b === btn) b.classList.add("wrong");
  });

  const fb = $("#quizFeedback");
  if (correct) {
    quizScore++;
    fb.className = "quiz-feedback show right";
    fb.textContent = "✓ Correct — the scene brought the fact back.";
  } else {
    fb.className = "quiz-feedback show miss";
    fb.textContent = `Not quite. Picture the scene again — the answer was “${q.answer}”.`;
  }
  $("#quizNext").style.display = "inline-flex";
  $("#quizNext").onclick = () => { quizPos++; paintQuestion(); };
}

function paintResult() {
  const card = $("#quizCard");
  const pct = Math.round(quizScore / quizQuestions.length * 100);
  let badge = "🌱 Keep walking the palace";
  if (pct >= 100) badge = "🏆 Palace Master — perfect recall";
  else if (pct >= 60) badge = "⭐ Strong recall";

  card.innerHTML = `
    <div class="quiz-result">
      <span class="quiz-badge">${badge}</span>
      <div class="quiz-score-ring grad-text">${quizScore}/${quizQuestions.length}</div>
      <p>You recalled ${pct}% of your anchors without looking at any notes. That's spatial memory at work.</p>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn--primary" id="quizRetry">Test again</button>
        <button class="btn btn--ghost" data-nav="hall">Back to palace</button>
      </div>
    </div>`;
  $("#quizRetry").addEventListener("click", renderQuiz);
}

/* ----------------------------------------------------------
   10. TEACHER MODE  (note → rooms generator + class mock)
---------------------------------------------------------- */
const NOTE_MAP = [
  { keys: ["heart", "blood", "pump"], emoji: "❤️", room: "The Heart Room", anchor: "Red delivery truck = blood carries oxygen" },
  { keys: ["oxygen", "red blood", "carry"], emoji: "🚚", room: "The Heart Room", anchor: "Delivery truck anchor for oxygen transport" },
  { keys: ["brain", "memory", "control", "nerve"], emoji: "🧠", room: "The Brain Room", anchor: "Mission-control desk = brain controls the body" },
  { keys: ["lung", "carbon dioxide", "breath", "air"], emoji: "🫁", room: "The Lungs Room", anchor: "Swap machine = gas exchange in the alveoli" },
  { keys: ["bone", "skeleton", "ribcage"], emoji: "🦴", room: "The Skeleton Room", anchor: "Golden scaffolding = bones give structure" },
  { keys: ["digest", "stomach", "intestine"], emoji: "🍎", room: "The Digestion Room", anchor: "Conveyor belt = food breaks down on a journey" }
];

$("#generateRooms").addEventListener("click", () => {
  const text = $("#notesInput").value.toLowerCase();
  const lines = text.split(/\n|\./).map((l) => l.trim()).filter(Boolean);
  const seen = new Set();
  const results = [];

  lines.forEach((line) => {
    const match = NOTE_MAP.find((m) => m.keys.some((k) => line.includes(k)));
    if (match && !seen.has(match.room + match.anchor)) {
      seen.add(match.room + match.anchor);
      results.push(match);
    }
  });
  if (!results.length) results.push({ emoji: "✨", room: "The Discovery Room", anchor: "We'd auto-generate a vivid anchor for each key sentence." });

  const box = $("#generatedRooms");
  const ul = $("#generatedList");
  ul.innerHTML = results.map((r) => `
    <li><span class="gen-emoji">${r.emoji}</span><div><div class="gen-room">${r.room}</div><div class="gen-anchor">${r.anchor}</div></div></li>`).join("");
  box.hidden = false;
  toast("✨", `Generated ${results.length} memory room${results.length > 1 ? "s" : ""}`);
});

// Class dashboard (demo data only — no real students)
const CLASS_DATA = [
  { name: "Student A", rooms: ["done", "done", "part", "none"], recall: "80%" },
  { name: "Student B", rooms: ["done", "done", "done", "done"], recall: "100%" },
  { name: "Student C", rooms: ["done", "part", "none", "none"], recall: "45%" },
  { name: "Student D", rooms: ["done", "done", "done", "part"], recall: "90%" },
  { name: "Student E", rooms: ["part", "none", "none", "none"], recall: "—" }
];
function renderClassTable() {
  $("#classTable").innerHTML = CLASS_DATA.map((s) => `
    <tr>
      <td>${s.name}</td>
      <td><span class="room-pips">${s.rooms.map((r) => `<span class="pip ${r}"></span>`).join("")}</span></td>
      <td class="recall-score">${s.recall}</td>
    </tr>`).join("");
}

const TEACHER_TOOLS = [
  ["📝", "Upload lesson notes"], ["🏛️", "Auto-build a palace"], ["🎯", "Assign walkthroughs"],
  ["📊", "Track room completion"], ["🧩", "Auto-generate quizzes"], ["🎓", "Adapt by exam board"],
  ["♿", "SEN-friendly modes"], ["🗺️", "Printable revision maps"]
];
function renderTeacherChips() {
  $("#teacherChips").innerHTML = TEACHER_TOOLS.map(([e, t]) =>
    `<div class="tool-chip"><span>${e}</span>${t}</div>`).join("");
}

/* ----------------------------------------------------------
   11. ROADMAP + THEMES
---------------------------------------------------------- */
const ROADMAP = [
  { phase: "now", label: "Prototype (now)", items: [
    "Walk-through rooms with clickable anchors", "Fact cards tied to vivid scenes",
    "Recall quiz from discovered anchors", "Progress tracking & mini map", "Teacher-mode preview" ] },
  { phase: "next", label: "Next", items: [
    "AI turns lesson notes into rooms", "Voice narration from the guide",
    "Class dashboards & assignments", "Accessibility & calm-mode controls", "Build-your-own-palace editor" ] },
  { phase: "later", label: "Later", items: [
    "Curriculum packs by exam board", "Student-created palaces & sharing",
    "Streaks, badges & revision journeys", "Printable / exportable revision maps", "Whole-school analytics" ] }
];
function renderRoadmap() {
  $("#roadmap").innerHTML = ROADMAP.map((c) => `
    <div class="road-card">
      <span class="road-phase ${c.phase}">${c.label}</span>
      <h3>${c.phase === "now" ? "What works today" : c.phase === "next" ? "Building toward" : "The full platform"}</h3>
      <ul>${c.items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </div>`).join("");
}

const THEMES = [
  ["🏰", "Castle"], ["🚀", "Spaceship"], ["🏛️", "Museum"], ["🌆", "City"], ["🌴", "Rainforest"], ["🧪", "Laboratory"]
];
function renderThemes() {
  $("#themeRow").innerHTML = THEMES.map(([e, n]) =>
    `<div class="theme-pill"><span class="theme-pill-emoji">${e}</span><span class="theme-pill-name">${n}</span><span class="theme-pill-soon">theme · soon</span></div>`).join("");
}

/* ----------------------------------------------------------
   12. ACCESSIBILITY — reduced-motion / calm mode
---------------------------------------------------------- */
const motionBtn = $("#motionToggle");
function applyMotionPref(reduced) {
  document.body.dataset.reducedMotion = reduced ? "true" : "false";
  motionBtn.setAttribute("aria-pressed", reduced ? "true" : "false");
  motionBtn.querySelector(".icon-btn-text").textContent = reduced ? "Calm mode on" : "Calm mode";
}
// respect OS preference on load
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) applyMotionPref(true);
motionBtn.addEventListener("click", () => applyMotionPref(document.body.dataset.reducedMotion !== "true"));

/* ----------------------------------------------------------
   13. TOAST
---------------------------------------------------------- */
let toastTimer;
function toast(emoji, msg) {
  const t = $("#toast");
  t.innerHTML = `<span class="toast-emoji">${emoji}</span>${msg}`;
  t.hidden = false;
  requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.remove("show");
    setTimeout(() => (t.hidden = true), 400);
  }, 2200);
}

/* ----------------------------------------------------------
   14. INIT
---------------------------------------------------------- */
function init() {
  updateGlobalProgress();
  renderTeacherChips();
  renderClassTable();
  renderRoadmap();
  renderThemes();
}
init();
