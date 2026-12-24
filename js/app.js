// Haupt-Router & Ansichten der Ursulas Computer Schule 8.0+
import { progress } from "./progress.js";
import { speech } from "./speech.js";
import { mountVideo, mountSourceLine } from "./video.js";
import { mountQuiz } from "./exercises/quiz.js";
import { mountClickSim } from "./exercises/clicksim.js";
import { mountOrdering } from "./exercises/ordering.js";
import { mountMatching } from "./exercises/matching.js";
import { mountPhishing } from "./exercises/phishing.js";

const EXERCISE_MOUNTS = {
  quiz: mountQuiz,
  clicksim: mountClickSim,
  ordering: mountOrdering,
  matching: mountMatching,
  phishing: mountPhishing,
};

let content = null;
const app = document.getElementById("app");

// ---------- Laden ----------
async function loadContent() {
  if (content) return content;
  const res = await fetch("content/modules.json");
  content = await res.json();
  return content;
}

// ---------- Router ----------
const routes = {
  "": renderHome,
  home: renderHome,
  module: renderModule,
  lesson: renderLesson,
};

async function navigate(hash) {
  speech.stop();
  const clean = hash.replace(/^#\/?/, "");
  const [routeName, param] = clean.split("/");
  const handler = routes[routeName] || routes.home;
  await loadContent();
  app.innerHTML = "";
  window.scrollTo(0, 0);
  handler(param);
}

window.addEventListener("hashchange", () => navigate(location.hash));

// ---------- Bausteine ----------
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function topbar(withProgress = true) {
  const bar = el("header", "topbar");

  const brand = el("div", "brand");
  const logo = el("div", "brand-logo", "U");
  logo.setAttribute("aria-hidden", "true");
  const names = el("div");
  names.appendChild(el("div", "brand-name", "Ursulas Computer Schule"));
  names.appendChild(el("div", "brand-sub", "Version 8.0+"));
  brand.append(logo, names);
  bar.appendChild(brand);

  if (withProgress) {
    const total = content.modules.reduce((n, m) => n + m.lessons.length, 0);
    const done = progress.doneCount();
    const wrap = el("div", "top-progress");
    const track = el("div", "tp-track");
    const fill = el("div", "tp-fill");
    fill.style.width = `${total ? (done / total) * 100 : 0}%`;
    track.appendChild(fill);
    wrap.append(track, el("span", "tp-text", `${done}/${total} Lektionen`));
    bar.appendChild(wrap);
  }
  return bar;
}

function helpFab() {
  const fab = el("button", "help-fab", "❓ Hilfe");
  fab.type = "button";
  fab.addEventListener("click", openHelp);
  return fab;
}

function openHelp() {
  const panel = el("div", "help-panel open");
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "Hilfe");
  const card = el("div", "hp-card");
  card.appendChild(el("h2", null, "Wie kann ich dir helfen?"));
  const ul = el("ul");
  [
    "Jede Lektion hat drei Schritte: Video schauen, Merksatz merken, Übung machen.",
    "Du kannst nichts kaputt machen — die Übungen laufen auf einem Übungs-PC.",
    "Es gibt keine Zeitlimits. Alles lässt sich wiederholen.",
    "Bleibst du hängen: Frage eine Vertrauensperson oder rufe sie an.",
  ].forEach((t) => ul.appendChild(el("li", null, t)));
  card.appendChild(ul);

  const close = el("button", "btn btn-primary btn-block", "Verstanden, weiter");
  close.type = "button";
  close.addEventListener("click", () => panel.remove());
  card.appendChild(close);

  panel.appendChild(card);
  panel.addEventListener("click", (ev) => {
    if (ev.target === panel) panel.remove();
  });
  document.body.appendChild(panel);
  close.focus();
}

// ---------- Ansicht: Start ----------
function renderHome() {
  app.appendChild(topbar());

  const name = "Ursula"; // Personalisierung (konfigurierbar in Phase 2)
  app.appendChild(el("h1", "hello", `Guten Tag, ${name} 👋`));
  app.appendChild(
    el("p", "hello-sub", "Schön, dass du dabei bist. Eine kleine Einheit pro Tag reicht.")
  );

  // Wochenziel
  const total = content.modules.reduce((n, m) => n + m.lessons.length, 0);
  const done = progress.doneCount();
  const week = el("section", "week-card");
  week.appendChild(el("div", "wc-title", "🏆 Dein Fortschritt"));
  const track = el("div", "progress-track");
  const fill = el("div", "progress-fill");
  fill.style.width = `${total ? (done / total) * 100 : 0}%`;
  track.appendChild(fill);
  week.appendChild(track);
  week.appendChild(
    el("div", "progress-label", `${done} von ${total} Lektionen geschafft — weiter so!`)
  );
  app.appendChild(week);

  // Weitermachen
  const lastId = progress.lastLesson();
  if (lastId) {
    const lesson = findLesson(lastId);
    if (lesson && !progress.isDone(lastId)) {
      const resume = el("button", "btn btn-primary btn-block", `▶ Weiter bei: ${lesson.lesson.title}`);
      resume.type = "button";
      resume.style.marginBottom = "24px";
      resume.addEventListener("click", () => {
        location.hash = `#/lesson/${lastId}`;
      });
      app.appendChild(resume);
    }
  }

  // Module
  app.appendChild(el("h2", null, "Deine Module"));
  const grid = el("div", "module-grid");
  grid.style.marginTop = "14px";

  content.modules.forEach((mod) => {
    const card = el("button", "module-card");
    card.type = "button";
    const modDone = mod.lessons.filter((l) => progress.isDone(l.id)).length;
    card.appendChild(el("span", "pill blue", `Modul ${mod.id}`));
    card.appendChild(el("div", "mc-title", mod.title));
    card.appendChild(el("div", "mc-desc", mod.description));
    card.appendChild(
      el("div", "mc-meta", `${modDone} von ${mod.lessons.length} Lektionen ✓`)
    );
    card.addEventListener("click", () => {
      location.hash = `#/module/${mod.id}`;
    });
    grid.appendChild(card);
  });
  app.appendChild(grid);

  app.appendChild(helpFab());
}

// ---------- Ansicht: Modul ----------
function renderModule(modId) {
  const mod = content.modules.find((m) => m.id === modId) || content.modules[0];
  app.appendChild(topbar());

  const back = el("button", "back-btn", "← Zurück zur Startseite");
  back.type = "button";
  back.addEventListener("click", () => (location.hash = "#/home"));
  app.appendChild(back);

  const head = el("section", "lesson-head");
  head.appendChild(el("span", "pill blue", `Modul ${mod.id}`));
  head.appendChild(el("h1", "hello", mod.title));
  head.appendChild(el("p", "hello-sub", mod.description));
  app.appendChild(head);

  const list = el("div", "lesson-list");
  mod.lessons.forEach((lesson, i) => {
    const row = el("button", "lesson-row");
    row.type = "button";
    if (progress.isDone(lesson.id)) row.classList.add("done");

    const status = el("span", "lr-status", progress.isDone(lesson.id) ? "✓" : String(i + 1));
    const textWrap = el("div");
    textWrap.appendChild(el("div", "lr-title", lesson.title));
    textWrap.appendChild(el("div", "lr-goal", lesson.goal));
    const meta = el("div", "lr-goal", `⏱ ca. ${lesson.durationMin} Min. · ${exerciseLabel(lesson.exercise.type)}`);
    textWrap.appendChild(meta);

    row.append(status, textWrap);
    row.addEventListener("click", () => {
      location.hash = `#/lesson/${lesson.id}`;
    });
    list.appendChild(row);
  });
  app.appendChild(list);
  app.appendChild(helpFab());
}

function exerciseLabel(type) {
  return (
    {
      quiz: "Frage-Übung",
      clicksim: "Klick-Übung am Übungs-PC",
      ordering: "Reihenfolge-Übung",
      matching: "Zuordnungs-Übung",
      phishing: "Phishing-Check",
    }[type] || "Übung"
  );
}

// ---------- Ansicht: Lektion ----------
function renderLesson(lessonId) {
  const found = findLesson(lessonId);
  if (!found) {
    location.hash = "#/home";
    return;
  }
  const { module: mod, lesson } = found;
  progress.setLast(lesson.id);

  app.appendChild(topbar());

  const back = el("button", "back-btn", `← Zurück zu Modul ${mod.id}`);
  back.type = "button";
  back.addEventListener("click", () => (location.hash = `#/module/${mod.id}`));
  app.appendChild(back);

  const head = el("section", "lesson-head");
  head.appendChild(el("span", "pill", `Modul ${mod.id} · Lektion ${lesson.id}`));
  head.appendChild(el("h1", "hello", lesson.title));
  const goal = el("div", "lh-goal");
  goal.appendChild(el("strong", null, "Dein Ziel: "));
  goal.appendChild(document.createTextNode(lesson.goal));
  head.appendChild(goal);
  app.appendChild(head);

  // Schritte
  const steps = el("div", "lesson-steps");
  const stepDefs = [
    ["video", "1 · Video schauen"],
    ["merke", "2 · Merksatz"],
    ["exercise", "3 · Üben"],
  ];
  stepDefs.forEach(([key, label]) => {
    steps.appendChild(el("span", `step-chip${key === "video" ? " active" : ""}`, label));
  });
  app.appendChild(steps);

  // --- Schritt 1: Video ---
  const videoWrap = el("section");
  videoWrap.appendChild(el("div", "clip-label", lesson.video.clipLabel));
  const videoBox = el("div");
  videoWrap.appendChild(videoBox);
  mountVideo(videoBox, lesson.video);
  const srcBox = el("div");
  videoWrap.appendChild(srcBox);
  mountSourceLine(srcBox, lesson.video);
  app.appendChild(videoWrap);

  // Merksatz (mit Vorlesen)
  const ms = el("section", "merksatz");
  ms.appendChild(el("div", "ms-label", "DEIN MERKSATZ"));
  ms.appendChild(el("p", null, lesson.merksatz));
  const readBtn = el("button", "btn btn-ghost", "🔊 Vorlesen");
  readBtn.type = "button";
  readBtn.style.marginTop = "10px";
  readBtn.addEventListener("click", () => speech.speak(lesson.merksatz));
  ms.appendChild(readBtn);
  app.appendChild(ms);

  // --- Schritt 3: Übung ---
  const exSection = el("section", "exercise");
  exSection.setAttribute("aria-label", "Übung");
  app.appendChild(exSection);

  const mount = EXERCISE_MOUNTS[lesson.exercise.type];
  mount(exSection, lesson.exercise, () => completeLesson(lesson));

  // Transfer-Brücke (immer sichtbar unter der Übung)
  const bridge = el("section", "card");
  bridge.style.marginTop = "18px";
  bridge.appendChild(el("span", "pill warm", "UND AM ECHTEN PC"));
  const bp = el("p", null, lesson.bridge);
  bp.style.marginTop = "8px";
  bp.style.fontWeight = "600";
  bridge.appendChild(bp);
  app.appendChild(bridge);

  app.appendChild(helpFab());
}

function completeLesson(lesson) {
  progress.markDone(lesson.id);
  renderSuccess(lesson);
}

function renderSuccess(lesson) {
  app.innerHTML = "";
  app.appendChild(topbar());

  const screen = el("div", "success-screen");
  screen.appendChild(el("div", "ss-star", "🎉"));
  screen.appendChild(el("h2", null, `Geschafft: ${lesson.title}`));
  screen.appendChild(
    el("p", null, "Du hast diese Lektion abgeschlossen. Das nächste Mal wiederholen wir kurz — dann sitzt es.")
  );

  const cert = el("div", "certificate");
  cert.appendChild(el("div", "cert-school", "URSULAS COMPUTER SCHULE 8.0+"));
  cert.appendChild(el("div", "cert-name", `✅ ${lesson.title}`));
  cert.appendChild(el("div", "cert-text", lesson.goal));
  screen.appendChild(cert);

  // Weiter zu Modul/Übersicht
  const found = findLesson(lesson.id);
  const nextBtn = el("button", "btn btn-primary", "Weiter zu den Lektionen →");
  nextBtn.type = "button";
  nextBtn.addEventListener("click", () => {
    location.hash = found ? `#/module/${found.module.id}` : "#/home";
  });
  screen.appendChild(nextBtn);

  const homeBtn = el("button", "btn btn-ghost", "🏠 Zur Startseite");
  homeBtn.type = "button";
  homeBtn.style.marginTop = "12px";
  homeBtn.addEventListener("click", () => (location.hash = "#/home"));
  screen.appendChild(homeBtn);

  app.appendChild(screen);
  app.appendChild(helpFab());
  speech.speak(`Geschafft! ${lesson.title}. Du hast diese Lektion abgeschlossen.`);
}

// ---------- Helfer ----------
function findLesson(id) {
  for (const module of content.modules) {
    const lesson = module.lessons.find((l) => l.id === id);
    if (lesson) return { module, lesson };
  }
  return null;
}

// ---------- Start ----------
navigate(location.hash || "#/home");
