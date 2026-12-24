// Zuordnungs-Übung: Begriff (links) → Erklärung (rechts), per Klick paaren.
import { speech } from "../speech.js";
import { showSuccess } from "./quiz.js";

export function mountMatching(root, exercise, onDone) {
  root.innerHTML = "";

  const instruction = document.createElement("div");
  instruction.className = "ex-instruction";
  instruction.textContent = exercise.instruction;
  root.appendChild(instruction);

  // Rechte Seite gemischt (deterministisch: gespiegelt)
  const rightItems = [...exercise.pairs].reverse();
  let selectedLeft = null;
  let matchedCount = 0;

  const cols = document.createElement("div");
  cols.className = "match-cols";

  const leftCol = document.createElement("div");
  leftCol.className = "match-col";
  leftCol.setAttribute("aria-label", "Begriffe");

  const rightCol = document.createElement("div");
  rightCol.className = "match-col";
  rightCol.setAttribute("aria-label", "Erklärungen");

  exercise.pairs.forEach((p, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-item";
    btn.dataset.left = String(i);
    btn.textContent = p.left;
    btn.addEventListener("click", () => selectLeft(btn, p, i));
    leftCol.appendChild(btn);
  });

  rightItems.forEach((p) => {
    const origIndex = exercise.pairs.indexOf(p);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "match-item";
    btn.dataset.right = String(origIndex);
    btn.textContent = p.right;
    btn.addEventListener("click", () => selectRight(btn, origIndex));
    rightCol.appendChild(btn);
  });

  cols.append(leftCol, rightCol);
  root.appendChild(cols);

  function selectLeft(btn, pair, index) {
    if (btn.classList.contains("matched")) return;
    leftCol.querySelectorAll(".match-item").forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
    selectedLeft = { btn, pair, index };
    speech.speak(pair.left);
  }

  function selectRight(btn, rightIndex) {
    if (btn.classList.contains("matched") || !selectedLeft) {
      if (!selectedLeft) {
        flash(btn, false);
      }
      return;
    }
    if (rightIndex === selectedLeft.index) {
      // Treffer
      btn.classList.add("matched");
      selectedLeft.btn.classList.add("matched");
      selectedLeft.btn.classList.remove("selected");
      selectedLeft = null;
      matchedCount += 1;
      if (matchedCount === exercise.pairs.length) {
        setTimeout(() => {
          showSuccess(root, exercise.successText, onDone);
          speech.speak(exercise.successText);
        }, 400);
      }
    } else {
      // Fehlversuch: kurz rütteln, Auswahl bleibt
      flash(btn, true);
      selectedLeft.btn.classList.add("shake");
      setTimeout(() => {
        btn.classList.remove("shake");
        selectedLeft?.btn.classList.remove("shake");
      }, 350);
    }
  }

  function flash(el, isErr) {
    el.classList.add("shake");
    setTimeout(() => el.classList.remove("shake"), 350);
    if (isErr && selectedLeft) return;
    if (!selectedLeft) {
      speech.speak("Wähle zuerst einen Begriff links aus.");
    }
  }

  speech.speak(exercise.instruction);
}
