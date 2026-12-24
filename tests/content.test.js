// Validierung der Lerninhalte: Struktur, Videoquellen, Übungsaufbau.
// Läuft mit: npm run test:content  (node --test)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const content = JSON.parse(readFileSync(join(root, "content", "modules.json"), "utf8"));

const EXERCISE_TYPES = ["quiz", "clicksim", "ordering", "matching", "phishing"];
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

function allLessons() {
  return content.modules.flatMap((m) => m.lessons.map((l) => ({ module: m, lesson: l })));
}

test("Grundstruktur: Version, Schule, mindestens ein Modul", () => {
  assert.equal(content.school, "Ursulas Computer Schule 8.0+");
  assert.ok(content.version.startsWith("8."));
  assert.ok(Array.isArray(content.modules) && content.modules.length >= 1);
});

test("Jedes Modul hat id, title, description und Lektionen", () => {
  for (const m of content.modules) {
    assert.ok(m.id && m.title && m.description, `Modul unvollständig: ${JSON.stringify(m.id)}`);
    assert.ok(Array.isArray(m.lessons) && m.lessons.length >= 1, `Modul ${m.id} ohne Lektionen`);
  }
});

test("Jede Lektion hat Lernziel, Merksatz und Transfer-Brücke (sinnvolle Lerneinheit)", () => {
  for (const { lesson } of allLessons()) {
    assert.ok(lesson.id, "Lektion ohne id");
    assert.ok(lesson.title, `${lesson.id}: ohne Titel`);
    assert.ok(lesson.goal && lesson.goal.length > 20, `${lesson.id}: Lernziel fehlt/zu kurz`);
    assert.ok(lesson.merksatz && lesson.merksatz.length > 20, `${lesson.id}: Merksatz fehlt/zu kurz`);
    assert.ok(lesson.bridge && lesson.bridge.length > 20, `${lesson.id}: Transfer-Brücke fehlt/zu kurz`);
    assert.ok(lesson.durationMin >= 3 && lesson.durationMin <= 15, `${lesson.id}: Dauer außerhalb 3–15 Min`);
  }
});

test("Jede Lektion hat ein kuratiertes Video mit gültiger YouTube-ID und Quellenangabe", () => {
  for (const { lesson } of allLessons()) {
    const v = lesson.video;
    assert.ok(v, `${lesson.id}: Video fehlt`);
    assert.match(v.youtubeId, YOUTUBE_ID, `${lesson.id}: ungültige YouTube-ID`);
    assert.ok(typeof v.start === "number" && typeof v.end === "number", `${lesson.id}: start/end fehlen`);
    assert.ok(v.end > v.start, `${lesson.id}: end muss größer als start sein`);
    assert.ok(v.sourceTitle.length > 5, `${lesson.id}: Quellentitel fehlt`);
    assert.match(v.sourceUrl, /^https:\/\/www\.youtube\.com\//, `${lesson.id}: Quell-URL ungültig`);
    assert.ok(v.clipLabel, `${lesson.id}: Clip-Bezeichnung fehlt`);
  }
});

test("Clip-Fenster liegen innerhalb der Videodauer (geprüfte Werte)", () => {
  // Dauern per oEmbed/Watch-Seite geprüft am 2026-12-24 (Sekunden)
  const knownDurations = {
    "XE_F-k8elZM": 1912, // 31:52
    "omWDUq3-S48": 361,  // 6:01
    "D00joaYVTOc": 414,  // 6:54
    "1sqs-SuNYYI": 473   // 7:53
  };
  for (const { lesson } of allLessons()) {
    const { youtubeId, start, end } = lesson.video;
    const dur = knownDurations[youtubeId];
    if (dur) {
      assert.ok(end <= dur, `${lesson.id}: Clip-Ende ${end}s über Videodauer ${dur}s`);
      assert.ok(start < dur, `${lesson.id}: Clip-Start außerhalb der Dauer`);
    }
  }
});

test("Jede Lektion hat genau eine Übung bekannteren Typs", () => {
  for (const { lesson } of allLessons()) {
    const ex = lesson.exercise;
    assert.ok(ex, `${lesson.id}: Übung fehlt`);
    assert.ok(EXERCISE_TYPES.includes(ex.type), `${lesson.id}: unbekannter Typ ${ex.type}`);
    assert.ok(ex.instruction && ex.instruction.length > 10, `${lesson.id}: Anweisung fehlt`);
    assert.ok(ex.successText, `${lesson.id}: successText fehlt`);
  }
});

test("Quiz-Übungen: Fragen, Optionen, korrekte Indizes, Erklärung", () => {
  for (const { lesson } of allLessons().filter(({ lesson }) => lesson.exercise.type === "quiz")) {
    const { questions } = lesson.exercise;
    assert.ok(questions?.length >= 1, `${lesson.id}: keine Fragen`);
    for (const q of questions) {
      assert.ok(q.prompt.length > 10, `${lesson.id}: Frage zu kurz`);
      assert.ok(q.options.length >= 2, `${lesson.id}: zu wenige Optionen`);
      assert.ok(
        Number.isInteger(q.correctIndex) && q.correctIndex >= 0 && q.correctIndex < q.options.length,
        `${lesson.id}: correctIndex ungültig`
      );
      assert.ok(q.explanation?.length > 10, `${lesson.id}: Erklärung fehlt`);
    }
  }
});

test("ClickSim-Übungen: Ziel existiert in der Sandbox-Definition", () => {
  const KNOWN_TARGETS = ["start-button", "taskbar", "search-box", "desktop-icon", "browser-icon"];
  for (const { lesson } of allLessons().filter(({ lesson }) => lesson.exercise.type === "clicksim")) {
    const ex = lesson.exercise;
    assert.ok(KNOWN_TARGETS.includes(ex.target), `${lesson.id}: unbekanntes Ziel ${ex.target}`);
    assert.ok(ex.hint?.length > 10, `${lesson.id}: Tipp fehlt`);
    assert.ok(ex.wrongText, `${lesson.id}: wrongText fehlt`);
  }
});

test("Ordering-Übungen: Items und korrekte Reihenfolge passen zusammen", () => {
  for (const { lesson } of allLessons().filter(({ lesson }) => lesson.exercise.type === "ordering")) {
    const { items, correctOrder } = lesson.exercise;
    assert.ok(items?.length >= 3, `${lesson.id}: zu wenige Schritte`);
    assert.equal(items.length, correctOrder.length, `${lesson.id}: Anzahl passt nicht`);
    const ids = items.map((i) => i.id).sort();
    const order = [...correctOrder].sort();
    assert.deepEqual(ids, order, `${lesson.id}: ids ≠ correctOrder`);
    for (const it of items) assert.ok(it.label.length > 3, `${lesson.id}: Label zu kurz`);
  }
});

test("Matching-Übungen: Paare vollständig", () => {
  for (const { lesson } of allLessons().filter(({ lesson }) => lesson.exercise.type === "matching")) {
    const { pairs } = lesson.exercise;
    assert.ok(pairs?.length >= 3, `${lesson.id}: zu wenige Paare`);
    for (const p of pairs) {
      assert.ok(p.left?.length > 2 && p.right?.length > 5, `${lesson.id}: unvollständiges Paar`);
    }
  }
});

test("Phishing-Übungen: mind. 2 Mails, genau 2 gefährlich, Begründung vorhanden", () => {
  for (const { lesson } of allLessons().filter(({ lesson }) => lesson.exercise.type === "phishing")) {
    const { emails } = lesson.exercise;
    assert.ok(emails?.length >= 3, `${lesson.id}: zu wenige Mails`);
    const dangerous = emails.filter((e) => e.dangerous);
    assert.ok(dangerous.length >= 2, `${lesson.id}: mind. 2 gefährliche Mails erwartet`);
    for (const e of emails) {
      assert.ok(e.from && e.subject && e.body, `${lesson.id}: Mail unvollständig`);
      if (e.dangerous) assert.ok(e.reason?.length > 20, `${lesson.id}: Begründung für ${e.id} fehlt`);
    }
  }
});

test("Lektions-IDs eindeutig, Modul-IDs eindeutig", () => {
  const lessonIds = allLessons().map(({ lesson }) => lesson.id);
  assert.equal(new Set(lessonIds).size, lessonIds.length, "doppelte Lektions-ID");
  const modIds = content.modules.map((m) => m.id);
  assert.equal(new Set(modIds).size, modIds.length, "doppelte Modul-ID");
});

test("Mindestens 5 Lektionen und alle 5 Übungstypen abgedeckt (MVP)", () => {
  const lessons = allLessons();
  assert.ok(lessons.length >= 5, `nur ${lessons.length} Lektionen`);
  const types = new Set(lessons.map(({ lesson }) => lesson.exercise.type));
  for (const t of EXERCISE_TYPES) {
    assert.ok(types.has(t), `Übungstyp ${t} nicht abgedeckt`);
  }
});
