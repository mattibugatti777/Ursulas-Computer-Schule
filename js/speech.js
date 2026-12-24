// Vorlesen-Funktion (SpeechSynthesis) — für alle Texte in der App.
// Großzügige Sprechgeschwindigkeit, deutsche Stimme bevorzugt.

let cachedVoice = null;

function pickVoice() {
  if (cachedVoice) return cachedVoice;
  const voices = speechSynthesis.getVoices();
  if (!voices.length) return null;
  cachedVoice =
    voices.find((v) => v.lang.startsWith("de") && v.name.includes("Female")) ||
    voices.find((v) => v.lang.startsWith("de")) ||
    voices.find((v) => v.lang.startsWith("en")) ||
    voices[0];
  return cachedVoice;
}

// Voice-Liste lädt oft asynchron nach
if (typeof speechSynthesis !== "undefined") {
  speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickVoice();
  };
}

export const speech = {
  supported() {
    return typeof window !== "undefined" && "speechSynthesis" in window;
  },

  speak(text) {
    if (!this.supported()) return false;
    speechSynthesis.cancel(); // vorherige Vorlesung abbrechen
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "de-DE";
    utter.rate = 0.85; // etwas langsamer für die Zielgruppe
    utter.pitch = 1.0;
    const voice = pickVoice();
    if (voice) utter.voice = voice;
    speechSynthesis.speak(utter);
    return true;
  },

  stop() {
    if (this.supported()) speechSynthesis.cancel();
  },
};
