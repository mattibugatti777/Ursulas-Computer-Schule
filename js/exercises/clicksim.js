// Klick-Simulation: Windows-11-Nachbildung (Sandbox). Risikofrei.
import { speech } from "../speech.js";
import { showSuccess } from "./quiz.js";

export function mountClickSim(root, exercise, onDone) {
  root.innerHTML = "";

  const instruction = document.createElement("div");
  instruction.className = "ex-instruction";
  instruction.textContent = exercise.instruction;
  root.appendChild(instruction);

  const sandbox = document.createElement("div");
  sandbox.className = "sandbox";
  sandbox.setAttribute("role", "application");
  sandbox.setAttribute("aria-label", "Übungs-PC mit Taskleiste und Startknopf");
  sandbox.innerHTML = `
    <div class="desk-icons">
      <div class="desk-icon"><div class="di-glyph">📁</div>Dateien</div>
      <div class="desk-icon"><div class="di-glyph">🗑</div>Papierkorb</div>
    </div>
    <div class="win">
      <div class="win-tt"><span>📝 Notiz</span><span>✕</span></div>
      <div class="win-tb">Heute übe ich das Startmenü.<br>Das Symbol ist <b>unten in der Mitte</b>.</div>
    </div>
    <div class="start-menu" aria-hidden="true">
      <div class="sm-search">🔍 Hier suchen …</div>
      <div class="sm-apps">
        <div class="sm-app"><div class="sm-glyph">📧</div>Mail</div>
        <div class="sm-app"><div class="sm-glyph">🌐</div>Browser</div>
        <div class="sm-app"><div class="sm-glyph">🧮</div>Rechner</div>
        <div class="sm-app"><div class="sm-glyph">🖼</div>Bilder</div>
      </div>
    </div>
    <div class="taskbar">
      <div class="tb-icon" aria-hidden="true">🔍</div>
      <div class="tb-icon" aria-hidden="true">📁</div>
      <button type="button" class="start-button" aria-label="Startmenü öffnen">
        <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
          <rect x="0" y="0" width="7" height="7" fill="#fff"/>
          <rect x="9" y="0" width="7" height="7" fill="#fff"/>
          <rect x="0" y="9" width="7" height="7" fill="#fff"/>
          <rect x="9" y="9" width="7" height="7" fill="#fff"/>
        </svg>
      </button>
      <div class="tb-icon" aria-hidden="true">🌐</div>
      <div class="tb-icon" aria-hidden="true">✉</div>
    </div>
    <div class="start-glow" aria-hidden="true"></div>
  `;
  root.appendChild(sandbox);

  const hintBox = document.createElement("p");
  hintBox.className = "progress-label";
  hintBox.textContent = `💡 Tipp: ${exercise.hint}`;
  root.appendChild(hintBox);

  let tries = 0;

  // Erfolg: Klick auf Startknopf
  const startBtn = sandbox.querySelector(".start-button");
  startBtn.addEventListener("click", () => {
    sandbox.querySelector(".start-glow").style.display = "none";
    const menu = sandbox.querySelector(".start-menu");
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    root.querySelectorAll(".feedback").forEach((el) => el.remove());

    const fb = document.createElement("div");
    fb.className = "feedback ok";
    fb.setAttribute("role", "status");
    fb.innerHTML = `<span class="fb-icon">✓</span><span></span>`;
    fb.querySelector("span:last-child").textContent = exercise.successText;
    root.appendChild(fb);
    speech.speak(exercise.successText);

    setTimeout(() => showSuccess(root, exercise.successText, onDone), 1200);
  });

  // Fehlversuch: Klicks auf andere Elemente der Sandbox
  sandbox.addEventListener("click", (ev) => {
    if (ev.target.closest(".start-button") || ev.target.closest(".start-menu")) return;
    // Nur echte Klickziele (Icons, Fenster) zählen als Fehlversuch
    if (!ev.target.closest(".tb-icon, .desk-icon, .win")) return;
    tries += 1;
    root.querySelectorAll(".feedback").forEach((el) => el.remove());
    const fb = document.createElement("div");
    fb.className = "feedback err";
    fb.setAttribute("role", "status");
    fb.innerHTML = `<span class="fb-icon">!</span><span></span>`;
    fb.querySelector("span:last-child").textContent =
      tries >= 2 ? exercise.wrongText : "Fast! Schau noch mal genau hin.";
    root.appendChild(fb);
    speech.speak(tries >= 2 ? exercise.wrongText : "Fast! Schau noch mal genau hin.");
  });

  speech.speak(exercise.instruction);
}
