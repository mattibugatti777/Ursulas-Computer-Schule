// Fortschrittsverwaltung — lokal im Browser (DSGVO-freundlich, kein Konto).
const KEY = "ucs8-progress-v1";

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || { doneLessons: [], lastLesson: null };
  } catch {
    return { doneLessons: [], lastLesson: null };
  }
}

function save(data) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* Speicher voll/blockiert — Fortschritt bleibt dann nur im Speicher */
  }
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
    save({ doneLessons: [], lastLesson: null });
  },
};
