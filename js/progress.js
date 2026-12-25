// Fortschrittsverwaltung — lokal im Browser (DSGVO-freundlich, kein Konto).
// Robustheit: localStorage mit Speicher-Fallback, Backup als Datei,
// Reset einzelner Lektionen, Streak (Besuchstage) für Motivation.
const KEY = "ucs8-progress-v1";

const EMPTY = { doneLessons: [], lastLesson: null, visits: [] };

// Fallback, wenn localStorage blockiert ist (z. B. privater Modus):
// Der Fortschritt bleibt dann zumindest für diese Sitzung erhalten.
let memoryStore = null;

function readStore() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return memoryStore;
  }
}

function writeStore(data) {
  memoryStore = data;
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* localStorage nicht verfügbar — memoryStore hält den Stand */
  }
}

function load() {
  const data = readStore();
  if (!data || !Array.isArray(data.doneLessons)) return { ...EMPTY };
  return { ...EMPTY, ...data };
}

function save(data) {
  writeStore(data);
}

// Heutiges Datum als lokaler ISO-Tag (YYYY-MM-DD)
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function daysBetween(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}

export const progress = {
  isDone(lessonId) {
    return load().doneLessons.includes(lessonId);
  },

  markDone(lessonId) {
    const data = load();
    if (!data.doneLessons.includes(lessonId)) {
      data.doneLessons.push(lessonId);
    }
    data.lastLesson = lessonId;
    save(data);
    return data.doneLessons.length;
  },

  // Einzelne Lektion zurücksetzen (Fortschritt der anderen bleibt erhalten)
  resetLesson(lessonId) {
    const data = load();
    data.doneLessons = data.doneLessons.filter((id) => id !== lessonId);
    if (data.lastLesson === lessonId) data.lastLesson = null;
    save(data);
    return data.doneLessons.length;
  },

  setLast(lessonId) {
    const data = load();
    data.lastLesson = lessonId;
    save(data);
  },

  doneCount() {
    return load().doneLessons.length;
  },

  lastLesson() {
    return load().lastLesson;
  },

  reset() {
    save({ ...EMPTY });
  },

  // ---- Besuchstage / Streak (Motivation) ----
  touchVisit() {
    const data = load();
    const t = today();
    const visits = Array.isArray(data.visits) ? data.visits : [];
    if (visits[visits.length - 1] !== t) {
      visits.push(t);
      if (visits.length > 60) visits.splice(0, visits.length - 60);
    }
    data.visits = visits;
    save(data);
  },

  streak() {
    const data = load();
    const visits = Array.isArray(data.visits) ? data.visits : [];
    if (!visits.length) return 0;
    const last = visits[visits.length - 1];
    const t = today();
    const gap = daysBetween(last, t);
    if (gap > 1) return 0; // gestern nicht gelernt → Streak weg
    let n = 1;
    for (let i = visits.length - 1; i > 0; i -= 1) {
      if (daysBetween(visits[i - 1], visits[i]) === 1) n += 1;
      else break;
    }
    return n;
  },

  // ---- Backup: Fortschritt als Datei sichern & wiederherstellen ----
  exportBackup() {
    const data = load();
    return JSON.stringify(
      { app: "Ursulas Computer Schule 8.0+", version: 1, exported: new Date().toISOString(), data },
      null,
      2
    );
  },

  importBackup(json) {
    const parsed = JSON.parse(json); // wirft bei kaputter Datei
    const data = parsed && parsed.data ? parsed.data : parsed;
    if (!data || !Array.isArray(data.doneLessons)) {
      throw new Error("Unbekannte Datei — bitte eine gesicherte Fortschritts-Datei wählen.");
    }
    save({ ...EMPTY, ...data });
    return data.doneLessons.length;
  },

  storageAvailable() {
    try {
      const k = "__ucs_test__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      return true;
    } catch {
      return false;
    }
  },
};
