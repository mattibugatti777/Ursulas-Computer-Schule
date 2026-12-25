// Motivation & Easter-Eggs — macht Lernen spielerisch, ohne die Übungen zu stören.
// Dekoration ist immer pointer-events: none und rein visuell (Tests bleiben sicher).

const PRAISE = [
  "Super gemacht, Ursula! 🌟",
  "Weiter so — du wirst immer sicherer! 💪",
  "Klasse! Ein Schritt weiter zum Windows-Profi. 🚀",
  "Genau richtig gelöst — das sitzt! ✅",
  "Stark! Dein Hirn wächst gerade ein bisschen. 🧠",
  "Wunderbar — Übung macht den Meister. 🎓",
];

const MILESTONES = {
  3: "Drei Lektionen geschafft! Der Anfang ist das Halbe. 🌱",
  6: "Sechs Lektionen — du bist jetzt über der Hälfte! ⛵",
  9: "Neun Lektionen! Nur noch zwei bis zum Abschluss. 🏁",
};

const ALL_DONE = "👑 Alle Lektionen geschafft — offiziell Windows-11-Profi!";

export function praise() {
  return PRAISE[Math.floor(Math.random() * PRAISE.length)];
}

export function milestoneMessage(doneCount) {
  if (doneCount >= 11) return ALL_DONE;
  return MILESTONES[doneCount] || null;
}

// ---------- Konfetti (CSS-Animation, rein dekorativ) ----------
const CONFETTI_COLORS = ["#0078d4", "#38b2f5", "#ffd33d", "#0f7b0f", "#c42b1c", "#ffffff"];

export function confettiBurst(count = 36) {
  const layer = document.createElement("div");
  layer.className = "confetti-layer";
  layer.setAttribute("aria-hidden", "true");
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("i");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.animationDuration = `${1.6 + Math.random() * 1.4}s`;
    piece.style.width = `${7 + Math.random() * 6}px`;
    piece.style.height = `${10 + Math.random() * 8}px`;
    layer.appendChild(piece);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3600);
}

// ---------- Win11-Toast (Benachrichtigung) ----------
let toastBox = null;

export function showToast(title, text, ms = 5000) {
  if (!toastBox) {
    toastBox = document.createElement("div");
    toastBox.className = "toast-box";
    toastBox.setAttribute("aria-live", "polite");
    document.body.appendChild(toastBox);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.innerHTML = `
    <span class="toast-icon" aria-hidden="true">🎓</span>
    <span class="toast-body"><strong class="toast-title"></strong><span class="toast-text"></span></span>
    <button type="button" class="toast-close" aria-label="Meldung schließen">✕</button>
  `;
  toast.querySelector(".toast-title").textContent = title;
  toast.querySelector(".toast-text").textContent = text;
  toast.querySelector(".toast-close").addEventListener("click", () => toast.remove());
  toastBox.appendChild(toast);
  setTimeout(() => toast.remove(), ms);
  return toast;
}

// ---------- Ostereier ----------
const LOGO_EGGS = [
  "🥚 Du hast das Ei gefunden! Geheimtipp: Das Startmenü ist dein Freund.",
  "🥚 Geheimtipp 2: Im Video kannst du mit den Kapiteln springen.",
  "🥚 Geheimtipp 3: Du kannst nichts kaputt machen — versuch es ruhig!",
];

export function initEggs() {
  // 1) Logo 5× antippen → Konfetti + Geheimtipp
  const logo = document.querySelector(".brand-logo");
  if (logo) {
    let clicks = 0;
    let eggIndex = 0;
    logo.style.cursor = "pointer";
    logo.addEventListener("click", () => {
      clicks += 1;
      if (clicks >= 5) {
        clicks = 0;
        confettiBurst(28);
        showToast("🥚 Geheimtipp", LOGO_EGGS[eggIndex % LOGO_EGGS.length], 6000);
        eggIndex += 1;
      }
    });
  }

  // 2) Konami-Code (↑ ↑ ↓ ↓ ← → ← → B A) → Konfetti-Regen
  const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  document.addEventListener("keydown", (ev) => {
    const key = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key;
    if (key === seq[pos]) {
      pos += 1;
      if (pos === seq.length) {
        pos = 0;
        confettiBurst(80);
        showToast("🎉 Konami-Modus!", "Up, up, down, down — du hast den Party-Modus freigeschaltet!", 6000);
      }
    } else {
      pos = key === seq[0] ? 1 : 0;
    }
  });
}
