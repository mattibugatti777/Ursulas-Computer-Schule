// Phishing-Übung: Gefährliche E-Mails erkennen und auswählen.
import { speech } from "../speech.js";
import { showSuccess } from "./quiz.js";

export function mountPhishing(root, exercise, onDone) {
  root.innerHTML = "";

  const instruction = document.createElement("div");
  instruction.className = "ex-instruction";
  instruction.textContent = exercise.instruction;
  root.appendChild(instruction);

  const list = document.createElement("div");
  list.className = "mail-list";
  root.appendChild(list);

  let found = 0;
  const total = exercise.emails.filter((e) => e.dangerous).length;
  const wrongPicks = [];

  exercise.emails.forEach((mail) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "mail-card";
    card.dataset.id = mail.id;

    const from = document.createElement("div");
    from.className = "mc-from";
    from.textContent = `Von: ${mail.from}`;

    const subj = document.createElement("div");
    subj.className = "mc-subject";
    subj.textContent = mail.subject;

    const body = document.createElement("div");
    body.className = "mc-body";
    body.textContent = mail.body;

    const verdict = document.createElement("div");
    verdict.className = "mc-verdict";

    card.append(from, subj, body, verdict);
    card.addEventListener("click", () => pick(card, mail, verdict));
    list.appendChild(card);
  });

  function pick(card, mail, verdict) {
    if (card.classList.contains("revealed-danger") || card.classList.contains("revealed-safe")) return;

    if (mail.dangerous) {
      card.classList.add("revealed-danger");
      verdict.textContent = `⚠ Gefährlich! ${mail.reason}`;
      found += 1;
      speech.speak("Richtig erkannt. " + mail.reason);
      if (found === total) {
        setTimeout(() => {
          if (wrongPicks.length === 0) {
            showSuccess(root, exercise.successText, onDone);
            speech.speak(exercise.successText);
          } else {
            finishWithHints();
          }
        }, 600);
      }
    } else {
      card.classList.add("revealed-safe");
      verdict.textContent = "Sieht sicher aus — kein Warnsignal dabei.";
      wrongPicks.push(mail.id);
      root.querySelectorAll(".feedback").forEach((el) => el.remove());
      const fb = document.createElement("div");
      fb.className = "feedback err";
      fb.setAttribute("role", "status");
      fb.innerHTML = `<span class="fb-icon">!</span><span></span>`;
      fb.querySelector("span:last-child").textContent = exercise.failText;
      root.appendChild(fb);
      speech.speak(exercise.failText);
    }
  }

  function finishWithHints() {
    root.querySelectorAll(".feedback").forEach((el) => el.remove());
    const fb = document.createElement("div");
    fb.className = "feedback ok";
    fb.setAttribute("role", "status");
    fb.innerHTML = `<span class="fb-icon">✓</span><span></span>`;
    fb.querySelector("span:last-child").textContent =
      "Alle gefährlichen Mails gefunden! Einmal war es knapp — merk dir: Dringlichkeit + Datenforderung = Vorsicht.";
    root.appendChild(fb);
    showSuccess(root, exercise.successText, onDone);
  }

  speech.speak(exercise.instruction);
}
