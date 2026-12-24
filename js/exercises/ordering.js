// Reihenfolge-Übung: Schritte per ↑/↓ in die richtige Reihenfolge bringen.
import { speech } from "../speech.js";
import { showSuccess } from "./quiz.js";

export function mountOrdering(root, exercise, onDone) {
  root.innerHTML = "";

  const instruction = document.createElement("div");
  instruction.className = "ex-instruction";
  instruction.textContent = exercise.instruction;
  root.appendChild(instruction);

  // Anzeige-Reihenfolge: gemischt, aber deterministisch (stable shuffle über seed = Länge)
  let order = shuffleStable(exercise.items);

  const list = document.createElement("ol");
  list.className = "order-list";
  root.appendChild(list);

  const checkBtn = document.createElement("button");
  checkBtn.type = "button";
  checkBtn.className = "btn btn-primary btn-block";
  checkBtn.textContent = "Antwort prüfen";
  checkBtn.style.marginTop = "18px";
  root.appendChild(checkBtn);

  render();

  function render() {
    list.innerHTML = "";
    order.forEach((item, idx) => {
      const li = document.createElement("li");
      li.className = "order-item";

      const num = document.createElement("span");
      num.className = "oi-num";
      num.textContent = String(idx + 1);

      const label = document.createElement("span");
      label.className = "oi-label";
      label.textContent = item.label;

      const btns = document.createElement("span");
      btns.className = "oi-btns";

      const up = document.createElement("button");
      up.type = "button";
      up.className = "oi-btn";
      up.textContent = "↑";
      up.setAttribute("aria-label", `${item.label} nach oben`);
      up.disabled = idx === 0;
      up.addEventListener("click", () => {
        [order[idx - 1], order[idx]] = [order[idx], order[idx - 1]];
        render();
        focusIdx(idx - 1);
      });

      const down = document.createElement("button");
      down.type = "button";
      down.className = "oi-btn";
      down.textContent = "↓";
      down.setAttribute("aria-label", `${item.label} nach unten`);
      down.disabled = idx === order.length - 1;
      down.addEventListener("click", () => {
        [order[idx], order[idx + 1]] = [order[idx + 1], order[idx]];
        render();
        focusIdx(idx + 1);
      });

      btns.append(up, down);
      li.append(num, label, btns);
      list.appendChild(li);
    });
  }

  function focusIdx(i) {
    const buttons = list.querySelectorAll(".oi-btn");
    // pro Item 2 Buttons: up/down
    const target = buttons[i * 2 + (i >= 0 ? 0 : 0)];
    if (target && !target.disabled) target.focus();
    else {
      const alt = buttons[i * 2 + 1];
      if (alt) alt.focus();
    }
  }

  checkBtn.addEventListener("click", () => {
    const correct = exercise.correctOrder;
    const current = order.map((o) => o.id);
    const ok = current.every((id, i) => id === correct[i]);

    list.querySelectorAll(".order-item").forEach((li, i) => {
      li.classList.toggle("correct-pos", current[i] === correct[i]);
    });

    root.querySelectorAll(".feedback").forEach((el) => el.remove());

    if (ok) {
      showSuccess(root, exercise.successText, onDone);
      speech.speak(exercise.successText);
    } else {
      const fb = document.createElement("div");
      fb.className = "feedback err";
      fb.setAttribute("role", "status");
      fb.innerHTML = `<span class="fb-icon">!</span><span>Fast! Die grün markierten stimmen schon — die anderen tausche noch.</span>`;
      root.appendChild(fb);
      speech.speak("Fast! Die grün markierten stimmen schon — die anderen tausche noch.");
      checkBtn.textContent = "Nochmal prüfen";
    }
  });

  speech.speak(exercise.instruction);
}

// Deterministisches Mischen (gleicher Start = gleiche Reihenfolge, aber nicht die Lösung)
function shuffleStable(items) {
  const arr = [...items];
  // Einfache feste Permutation: abwechselnd von vorne/hinten
  const result = [];
  let front = true;
  while (arr.length) {
    result.push(front ? arr.shift() : arr.pop());
    front = !front;
  }
  // Sicherheit: nicht zufällig identisch mit der Lösung
  if (result.map((r) => r.id).join() === items.map((r) => r.id).join()) {
    result.push(result.shift());
  }
  return result;
}
