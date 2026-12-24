// Quiz-Übung: Multiple Choice mit Sofort-Feedback und Erklärung.
import { speech } from "../speech.js";

export function mountQuiz(root, exercise, onDone) {
  root.innerHTML = "";
  let qIndex = 0;
  let allCorrect = true;

  const instruction = document.createElement("div");
  instruction.className = "ex-instruction";
  instruction.textContent = exercise.instruction;
  root.appendChild(instruction);

  renderQuestion();

  function renderQuestion() {
    const q = exercise.questions[qIndex];
    root.querySelectorAll(".quiz-block, .feedback").forEach((el) => el.remove());

    const block = document.createElement("div");
    block.className = "quiz-block";

    const counter = document.createElement("p");
    counter.className = "progress-label";
    counter.textContent = `Frage ${qIndex + 1} von ${exercise.questions.length}`;
    block.appendChild(counter);

    const prompt = document.createElement("p");
    prompt.className = "quiz-q";
    prompt.textContent = q.prompt;
    block.appendChild(prompt);

    const list = document.createElement("div");
    list.className = "quiz-options";

    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      const letter = document.createElement("span");
      letter.className = "qo-letter";
      letter.textContent = String.fromCharCode(65 + i);
      const text = document.createElement("span");
      text.textContent = opt;
      btn.append(letter, text);
      btn.addEventListener("click", () => answer(i, btn, list, q));
      list.appendChild(btn);
    });

    block.appendChild(list);
    root.appendChild(block);
    speech.speak(q.prompt);
  }

  function answer(chosen, btn, list, q) {
    if (list.dataset.locked) return;
    list.dataset.locked = "1";

    const buttons = list.querySelectorAll(".quiz-opt");
    buttons.forEach((b) => (b.disabled = true));

    if (chosen === q.correctIndex) {
      btn.classList.add("correct");
      showFeedback(true, "Richtig! " + q.explanation);
    } else {
      btn.classList.add("wrong");
      buttons[q.correctIndex].classList.add("correct");
      allCorrect = false;
      showFeedback(false, "Das war es nicht ganz. " + q.explanation);
    }

    // Weiter-Button
    const next = document.createElement("button");
    next.type = "button";
    next.className = "btn btn-primary";
    next.textContent =
      qIndex < exercise.questions.length - 1 ? "Nächste Frage →" : "Weiter →";
    next.addEventListener("click", () => {
      if (qIndex < exercise.questions.length - 1) {
        qIndex += 1;
        renderQuestion();
      } else {
        finish();
      }
    });
    root.appendChild(next);
    next.focus();
  }

  function showFeedback(ok, text) {
    root.querySelectorAll(".feedback").forEach((el) => el.remove());
    const fb = document.createElement("div");
    fb.className = `feedback ${ok ? "ok" : "err"}`;
    fb.setAttribute("role", "status");
    const icon = document.createElement("span");
    icon.className = "fb-icon";
    icon.textContent = ok ? "✓" : "!";
    const span = document.createElement("span");
    span.textContent = text;
    fb.append(icon, span);
    root.appendChild(fb);
    speech.speak(text);
  }

  function finish() {
    root.querySelectorAll(".quiz-block, .feedback").forEach((el) => el.remove());
    if (allCorrect) {
      showSuccess(root, exercise.successText, onDone);
    } else {
      // Nochmal-Versuch: neu starten
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn btn-ghost btn-block";
      retry.textContent = "↻ Nochmal versuchen";
      retry.addEventListener("click", () => {
        qIndex = 0;
        allCorrect = true;
        renderQuestion();
      });
      root.appendChild(retry);
      const skip = document.createElement("button");
      skip.type = "button";
      skip.className = "btn btn-primary btn-block";
      skip.style.marginTop = "12px";
      skip.textContent = "Trotzdem weiter →";
      skip.addEventListener("click", () => showSuccess(root, exercise.successText, onDone));
      root.appendChild(skip);
    }
  }
}

export function showSuccess(root, text, onDone) {
  root.querySelectorAll(".feedback").forEach((el) => el.remove());
  const fb = document.createElement("div");
  fb.className = "feedback ok";
  fb.setAttribute("role", "status");
  const icon = document.createElement("span");
  icon.className = "fb-icon";
  icon.textContent = "✓";
  const span = document.createElement("span");
  span.textContent = text;
  fb.append(icon, span);
  root.appendChild(fb);
  speech.speak(text);

  const next = document.createElement("button");
  next.type = "button";
  next.className = "btn btn-success";
  next.style.marginTop = "16px";
  next.textContent = "Lektion abschließen →";
  next.addEventListener("click", () => onDone(true));
  root.appendChild(next);
  next.focus();
}
