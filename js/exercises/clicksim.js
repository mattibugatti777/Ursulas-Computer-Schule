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
      <div class="desk-icon"><div class="di-glyph">🖥️</div>Dieser PC</div>
      <div class="desk-icon"><div class="di-glyph">📁</div>Dateien</div>
      <div class="desk-icon"><div class="di-glyph">🌐</div>Browser</div>
      <div class="desk-icon"><div class="di-glyph">🖼️</div>Bilder</div>
      <div class="desk-icon"><div class="di-glyph">🗑</div>Papierkorb</div>
    </div>
    <div class="win">
      <div class="win-tt">
        <span>📝 Notiz</span>
        <span class="win-btns" aria-hidden="true">─&nbsp;&nbsp;□&nbsp;&nbsp;✕</span>
      </div>
      <div class="win-tb">
        <b>Heute übe ich das Startmenü.</b><br>
        Das Windows-Symbol ist <b>unten in der Mitte</b> der Taskleiste.<br>
        <span class="win-note-sub">Tipp: Alles andere ist nur zum Anschauen.</span>
      </div>
    </div>
    <div class="start-menu" aria-hidden="true">
      <div class="sm-search">🔍 Hier suchen …</div>
      <div class="sm-apps">
        <div class="sm-app"><div class="sm-glyph">📧</div>Mail</div>
        <div class="sm-app"><div class="sm-glyph">🌐</div>Browser</div>
        <div class="sm-app"><div class="sm-glyph">🧮</div>Rechner</div>
        <div class="sm-app"><div class="sm-glyph">🖼</div>Bilder</div>
        <div class="sm-app"><div class="sm-glyph">📅</div>Kalender</div>
        <div class="sm-app"><div class="sm-glyph">📷</div>Kamera</div>
        <div class="sm-app"><div class="sm-glyph">⚙️</div>Optionen</div>
        <div class="sm-app"><div class="sm-glyph">🧱</div>Windows-Store</div>
      </div>
      <div class="sm-footer"><span class="sm-user">👤 Ursula</span><span class="sm-power">⏻</span></div>
    </div>
    <div class="taskbar">
      <div class="tb-icon" aria-hidden="true">🔍</div>
      <div class="tb-icon" aria-hidden="true">🗔</div>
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
      <div class="tb-tray" aria-hidden="true">
        <span class="tb-wifi">📶</span><span class="tb-vol">🔊</span><span class="tb-clock">14:32</span>
      </div>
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
