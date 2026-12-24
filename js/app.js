// Haupt-Router & Ansichten der Ursulas Computer Schule 8.0+
// Layout: Windows-11-Shell — Kopfzeile + linke Navigation + Inhalt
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

const EXERCISE_LABELS = {
  quiz: "Frage-Übung",
  clicksim: "Klick-Übung am Übungs-PC",
  ordering: "Reihenfolge-Übung",
  matching: "Zuordnungs-Übung",
  phishing: "Phishing-Check",
};

let content = null;
const app = document.getElementById("app");
const sidebarEl = document.getElementById("sidebar");
const overlayEl = document.getElementById("sidebar-overlay");
const hamburgerEl = document.getElementById("hamburger");
const topProgressEl = document.getElementById("top-progress");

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
  uebersicht: renderUebersicht,
  module: renderModule,
  lesson: renderLesson,
};

async function navigate(hash) {
  speech.stop();
  const clean = hash.replace(/^#\/?/, "");
  const [routeName, param] = clean.split("/");
  const handler = routes[routeName] || routes.home;
  await loadContent();
  closeMobileMenu();
  app.innerHTML = "";
  window.scrollTo(0, 0);
  renderSidebar(routeName, param);
  renderTopProgress();
  handler(param);
}

window.addEventListener("hashchange", () => navigate(location.hash));

// ---------- Helfer ----------
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function fmtTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ---------- Shell: Sidebar (Win11-Navigation) ----------
function renderSidebar(routeName, param) {
  sidebarEl.innerHTML = "";

  const mk = (href, icon, text, badge, active) => {
    const a = el("a", `nav-item${active ? " active" : ""}`);
    a.href = href;
    if (active) a.setAttribute("aria-current", "page");
    a.appendChild(el("span", "ni-icon", icon));
    a.appendChild(el("span", "ni-text", text));
    if (badge != null) a.appendChild(el("span", "ni-badge", badge));
    return a;
  };

  const total = content.modules.reduce((n, m) => n + m.lessons.length, 0);
  const done = progress.doneCount();

  sidebarEl.appendChild(mk("#/home", "🏠", "Startseite"));
  sidebarEl.appendChild(
    mk("#/uebersicht", "📖", "Übersicht & Kapitel", `${done}/${total}`)
  );

  sidebarEl.appendChild(el("div", "nav-label", "Lernmodule"));
  for (const mod of content.modules) {
    const modDone = mod.lessons.filter((l) => progress.isDone(l.id)).length;
    const active =
      (routeName === "module" && param === mod.id) ||
      (routeName === "lesson" && findLesson(param)?.module.id === mod.id);
    sidebarEl.appendChild(
      mk(`#/module/${mod.id}`, moduleIcon(mod.id), `Modul ${mod.id} · ${mod.title}`,
         `${modDone}/${mod.lessons.length}`, active)
    );
  }

  sidebarEl.appendChild(el("hr", "nav-sep"));
  sidebarEl.appendChild(mk("#/home", "❓", "Hilfe & Tipps"));

  // Mobile: Navigationsklick schließt das Menü
  sidebarEl.querySelectorAll(".nav-item").forEach((a) => {
    a.addEventListener("click", () => closeMobileMenu());
  });

  // Startseite aktiv markieren, wenn keine Modul-Route
  if (routeName === "" || routeName === "home") {
    sidebarEl.querySelector(".nav-item")?.classList.add("active");
  }
  if (routeName === "uebersicht") {
    sidebarEl.querySelectorAll(".nav-item")[1]?.classList.add("active");
  }
}

function moduleIcon(id) {
  return { A: "🪟", B: "🌐", C: "✉️", D: "🛡️", E: "📹", F: "🛒" }[id] || "📘";
}

function renderTopProgress() {
  const total = content.modules.reduce((n, m) => n + m.lessons.length, 0);
  const done = progress.doneCount();
  topProgressEl.innerHTML = "";
  const track = el("div", "tp-track");
  const fill = el("div", "tp-fill");
  fill.style.width = `${total ? (done / total) * 100 : 0}%`;
  track.appendChild(fill);
  topProgressEl.append(track, el("span", "tp-text", `${done}/${total} Lektionen`));
}

// ---------- Mobiles Menü ----------
function openMobileMenu() {
  sidebarEl.classList.add("open");
  overlayEl.hidden = false;
  overlayEl.classList.add("show");
  hamburgerEl.setAttribute("aria-expanded", "true");
  hamburgerEl.setAttribute("aria-label", "Menü schließen");
}

function closeMobileMenu() {
  sidebarEl.classList.remove("open");
  overlayEl.classList.remove("show");
  overlayEl.hidden = true;
  hamburgerEl.setAttribute("aria-expanded", "false");
  hamburgerEl.setAttribute("aria-label", "Menü öffnen");
}

hamburgerEl.addEventListener("click", () => {
  if (sidebarEl.classList.contains("open")) closeMobileMenu();
  else openMobileMenu();
});
overlayEl.addEventListener("click", closeMobileMenu);
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape") closeMobileMenu();
});

// ---------- Hilfe ----------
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
    "Unter dem Video findest du das Kapitelverzeichnis — du kannst direkt in einen Abschnitt springen.",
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

  // Sprung zur Übersicht (Kapitelverzeichnis)
  const seeAll = el("button", "seealso");
  seeAll.type = "button";
  seeAll.append(
    el("span", null, "📖 Übersicht & Kapitelverzeichnis aller Lektionen"),
    el("span", "sa-arrow", "›")
  );
  seeAll.addEventListener("click", () => (location.hash = "#/uebersicht"));
  app.appendChild(seeAll);

  // Weitermachen
  const lastId = progress.lastLesson();
  if (lastId) {
    const lesson = findLesson(lastId);
    if (lesson && !progress.isDone(lastId)) {
      const resume = el("button", "btn btn-primary btn-block", `▶ Weiter bei: ${lesson.lesson.title}`);
      resume.type = "button";
      resume.style.marginBottom = "22px";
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
    card.appendChild(el("div", "mc-title", `${moduleIcon(mod.id)} ${mod.title}`));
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

// ---------- Ansicht: Übersicht / Kapitelverzeichnis ----------
function renderUebersicht() {
  app.appendChild(el("h1", "hello", "Übersicht & Kapitelverzeichnis"));
  app.appendChild(
    el(
      "p",
      "hello-sub",
      "Alle Module, Lektionen und Video-Kapitel auf einen Blick. Tippe auf eine Lektion, um direkt loszulegen."
    )
  );

  const toc = el("div", "toc");

  for (const mod of content.modules) {
    const section = el("section", "toc-module");

    const head = el("div", "toc-mod-head");
    head.appendChild(el("span", "pill blue", `Modul ${mod.id}`));
    head.appendChild(el("h2", null, `${moduleIcon(mod.id)} ${mod.title}`));
    const modDone = mod.lessons.filter((l) => progress.isDone(l.id)).length;
    head.appendChild(el("span", "toc-badge", `${modDone}/${mod.lessons.length} geschafft`));
    section.appendChild(head);

    const list = el("ol", "toc-lessons");
    for (const lesson of mod.lessons) {
      const row = el("li", `toc-row${progress.isDone(lesson.id) ? " done" : ""}`);
      row.setAttribute("role", "link");
      row.setAttribute("tabindex", "0");
      row.setAttribute("aria-label", `Lektion ${lesson.id}: ${lesson.title}`);

      row.appendChild(el("span", "toc-id", lesson.id));

      const main = el("div", "toc-main");
      main.appendChild(el("span", "toc-title", lesson.title));
      const chapters = lesson.video.chapters;
      main.appendChild(
        el(
          "span",
          "toc-chapters",
          chapters
            ? `🎬 Kapitel: ${chapters.map((c) => c.label).join(" · ")}`
            : `🎬 ${lesson.video.clipLabel}`
        )
      );
      row.appendChild(main);

      row.appendChild(
        el(
          "div",
          "toc-meta",
          `⏱ ${lesson.durationMin} Min\n${EXERCISE_LABELS[lesson.exercise.type]}`
        )
      );

      const status = el(
        "span",
        "toc-status",
        progress.isDone(lesson.id) ? "✓" : "›"
      );
      row.appendChild(status);

      const go = () => (location.hash = `#/lesson/${lesson.id}`);
      row.addEventListener("click", go);
      row.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          go();
        }
      });

      list.appendChild(row);
    }
    section.appendChild(list);
    toc.appendChild(section);
  }

  app.appendChild(toc);
  app.appendChild(helpFab());
}

// ---------- Ansicht: Modul ----------
function renderModule(modId) {
  const mod = content.modules.find((m) => m.id === modId) || content.modules[0];

  const back = el("button", "back-btn", "← Zurück zur Startseite");
  back.type = "button";
  back.addEventListener("click", () => (location.hash = "#/home"));
  app.appendChild(back);

  const head = el("section", "lesson-head");
  head.appendChild(el("span", "pill blue", `Modul ${mod.id}`));
  head.appendChild(el("h1", "hello", `${moduleIcon(mod.id)} ${mod.title}`));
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
    textWrap.appendChild(
      el("div", "lr-goal", `⏱ ca. ${lesson.durationMin} Min. · ${EXERCISE_LABELS[lesson.exercise.type]}`)
    );

    row.append(status, textWrap);
    row.addEventListener("click", () => {
      location.hash = `#/lesson/${lesson.id}`;
    });
    list.appendChild(row);
  });
  app.appendChild(list);
  app.appendChild(helpFab());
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
  [
    ["video", "1 · Video schauen"],
    ["merke", "2 · Merksatz"],
    ["exercise", "3 · Üben"],
  ].forEach(([key, label]) => {
    steps.appendChild(el("span", `step-chip${key === "video" ? " active" : ""}`, label));
  });
  app.appendChild(steps);

  // --- Schritt 1: Video + Kapitelverzeichnis ---
  const videoWrap = el("section");
  videoWrap.appendChild(el("div", "clip-label", lesson.video.clipLabel));
  const videoBox = el("div");
  videoWrap.appendChild(videoBox);
  mountVideo(videoBox, lesson.video);
  const srcBox = el("div");
  videoWrap.appendChild(srcBox);
  mountSourceLine(srcBox, lesson.video);
  app.appendChild(videoWrap);

  // Kapitelverzeichnis unter dem Video
  const chapters = lesson.video.chapters;
  if (chapters?.length) {
    const toc = el("section", "chapters");
    toc.setAttribute("aria-label", "Kapitelverzeichnis des Videos");
    toc.appendChild(el("h3", null, "📖 Kapitelverzeichnis — direkt einspringen"));
    const clist = el("ul", "chapter-list");
    for (const c of chapters) {
      const li = el("li");
      const btn = el("button", "chapter-item");
      btn.type = "button";
      btn.appendChild(el("span", "ch-time", fmtTime(c.t)));
      btn.appendChild(el("span", "ch-label", c.label));
      btn.addEventListener("click", () => seekVideo(videoBox, lesson.video, c.t));
      li.appendChild(btn);
      clist.appendChild(li);
    }
    toc.appendChild(clist);
    app.appendChild(toc);
  }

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

  // Transfer-Brücke
  const bridge = el("section", "card");
  bridge.style.marginTop = "16px";
  bridge.appendChild(el("span", "pill warm", "UND AM ECHTEN PC"));
  const bp = el("p", null, lesson.bridge);
  bp.style.marginTop = "8px";
  bp.style.fontWeight = "600";
  bridge.appendChild(bp);
  app.appendChild(bridge);

  app.appendChild(helpFab());
}

// Kapitelsprung: seeking per YouTube-IFrame-API (postMessage) oder direkter Start
function seekVideo(videoBox, video, seconds) {
  const iframe = videoBox.querySelector("iframe");
  if (iframe) {
    iframe.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "seekTo", args: [seconds, true] }),
      "*"
    );
    iframe.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func: "playVideo", args: [] }),
      "*"
    );
  } else {
    // Noch nicht gestartet: direkt am Kapitel starten (ohne Extra-Klick)
    mountVideo(videoBox, video, seconds, true);
  }
}

function completeLesson(lesson) {
  progress.markDone(lesson.id);
  renderSuccess(lesson);
}

function renderSuccess(lesson) {
  app.innerHTML = "";
  renderTopProgress();
  renderSidebar("lesson", lesson.id);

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
