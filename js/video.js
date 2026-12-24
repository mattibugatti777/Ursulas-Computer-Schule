// Video-Integration: YouTube-IFrame, erst nach Klick eingebettet (kein Cookie-Laden vorher).
// Clip-Fenster über start/end — das „Zusammenfügen“ aus dem Konzept.

export function mountVideo(container, video) {
  container.innerHTML = "";

  const frame = document.createElement("div");
  frame.className = "video-frame";

  // Platzhalter mit großem Play-Button (Senioren-freundlich, großer Touch-Target)
  const placeholder = document.createElement("div");
  placeholder.className = "video-placeholder";

  const playBtn = document.createElement("button");
  playBtn.className = "vp-play";
  playBtn.type = "button";
  playBtn.setAttribute("aria-label", "Video abspielen");
  playBtn.textContent = "▶";

  const hint = document.createElement("span");
  hint.className = "vp-hint";
  hint.textContent = "Video starten (Dauer des Auschnitts: " + formatDur(video) + ")";

  placeholder.append(playBtn, hint);
  frame.appendChild(placeholder);
  container.appendChild(frame);

  playBtn.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    // nocookie-Domain + Kapitel-Fenster (start/end)
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      cc_lang_pref: "de",
      cc_load_policy: "1",
    });
    if (video.start) params.set("start", String(video.start));
    if (video.end) params.set("end", String(video.end));
    iframe.src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params}`;
    iframe.title = video.sourceTitle;
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    frame.innerHTML = "";
    frame.appendChild(iframe);
  });
}

function formatDur(video) {
  const sec = (video.end || 0) - (video.start || 0);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")} min`;
}

export function mountSourceLine(container, video) {
  container.innerHTML = "";
  const line = document.createElement("p");
  line.className = "source-line";
  const a = document.createElement("a");
  a.href = video.sourceUrl;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = video.sourceTitle;
  line.append("Quelle: ", a, ` · ${video.sourceChannel}`);
  container.appendChild(line);
}
