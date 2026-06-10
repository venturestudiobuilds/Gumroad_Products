# MindPalace — *Walk through your knowledge.*

An interactive **Memory Palace learning walkthrough** — a Sherlock-style memory
palace crossed with Google Street View and turned into a polished, school-safe
education product. Knowledge becomes a *place* you explore rather than a document
you stare at.

This is the **first prototype** of a future education platform. It is a
self-contained, front-end-only experience (no backend, no data collection,
demo data only) packaged as a **private desktop website**.

---

## ▶ How to run it (private desktop website)

It's a static site — three core files plus a manifest. Two ways to open it:

**Option A — double-click (fastest):**
Open `index.html` in any modern desktop browser (Chrome, Edge, Safari, Firefox).

**Option B — run a tiny local server (recommended, enables the install-as-app
and manifest features):**

```bash
# from this folder
python3 -m http.server 8080
#   then visit  http://localhost:8080
```

or, if you prefer Node:

```bash
npx serve .
```

**Install it as a desktop app (private, no app store):**
Open the local-server URL in Chrome/Edge → address-bar **Install** icon →
*Install MindPalace*. It launches in its own window like a native desktop app,
running entirely on your machine.

> **Privacy:** everything runs in the browser. No accounts, no analytics, no
> network calls except optional Google Fonts (the design degrades gracefully to
> system fonts offline). Nothing leaves the device. Safe to host on a private
> intranet or share as a folder.

---

## 🗂 Files

| File | Purpose |
|------|---------|
| `index.html` | Structure: landing, hall, rooms, recall, teacher, roadmap |
| `style.css` | Cinematic dark-academia × Apple-product design system |
| `script.js` | Palace data model + all interactivity |
| `manifest.webmanifest` | Makes it installable as a private desktop app |

---

## 🧠 What I built

A clickable prototype where a student learns **“The Human Body”** by walking
through a memory palace:

1. **Landing screen** — product hero with the core promise and three pillars.
2. **How it works** — a 3-step explainer of the method of loci.
3. **The Learning Hall** — an entrance hall of glowing doors, one per room,
   each showing how many anchors you've found, with a guide character (*Athena*).
4. **Four learning rooms** — Heart, Brain, Lungs, Skeleton — each a depth-styled
   scene with floating, glowing **clickable objects**.
5. **Memory anchors + fact cards** — every fact is tied to a vivid scene
   (e.g. a **red delivery truck = blood carries oxygen**). Clicking an object
   opens a fact card and saves the anchor to memory.
6. **Progress tracking** — a global ring in the top bar, per-room bars, and door
   states in the hall.
7. **Mini map** — jump between rooms; completed rooms light up.
8. **Recall quiz** — unlocks after 3 anchors; questions are generated only from
   anchors you've actually discovered, so recall mirrors the walk. Scored with
   badges.
9. **Teacher mode** — paste lesson notes → auto-suggested rooms & anchors, plus a
   mocked class-progress dashboard (demo students only).
10. **Roadmap + palace themes** — now / next / later, and future themes
    (castle, spaceship, museum, city, rainforest, lab).
11. **Accessibility** — a **Calm mode** toggle that respects `prefers-reduced-motion`
    and stops all ambient animation.
12. **Responsive** — tuned for desktop, scales down to tablet.

---

## 📦 Product summary

**MindPalace** turns any topic into a navigable building. Each subtopic is a
room; each key fact is anchored to a memorable visual object. Students learn by
*moving through ideas*, then test recall by re-walking the palace from memory.
It targets revision, recall, exam prep, visual learning, and ADHD/dyslexia-
friendly study — packaged to feel like a premium learning app, not a gimmick.

---

## ⏭ Suggested next features

- **AI note → room generator** (the teacher panel is the stub for this).
- **Voice narration** from the guide character for each room/anchor.
- **Build-your-own-palace editor** so students create their own loci.
- **Save state** (localStorage now; accounts later) for streaks and journeys.
- **More topics & themes** — World War II, the water cycle, Macbeth.
- **Printable / exportable revision map** of a completed palace.

---

## 🏫 How this becomes a school product

- Teachers **upload lesson notes** and **auto-generate** a memory palace per topic.
- **Assign walkthroughs** to classes and **track room completion** + recall.
- **Curriculum packs** adapted by subject, year group, and exam board.
- **SEN-friendly modes**, voice narration, and accessibility controls built in.
- **Class dashboards** and whole-school analytics.
- Strictly **demo/placeholder data** in the prototype — no real student data.

---

## 🎨 Design decisions

- **Dark academia × Apple × interactive museum**: deep indigo base, gold + violet
  accents, `Fraunces` display serif over `Inter`, soft gradients, glassmorphism,
  glowing room markers — premium and slightly mysterious, never childish.
- **Anchors over text**: every fact leads with a *scene*, because the scene is
  what makes the fact stick. The card surfaces the visual before the explanation.
- **Recall mirrors discovery**: the quiz only asks about anchors you've found,
  reinforcing the spatial loop rather than testing unseen material.
- **Accessibility as a first-class toggle**, not an afterthought.
- **Zero backend / zero data**: a safe, shareable, install-anywhere prototype
  that already feels like the first version of a real platform.
