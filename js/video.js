// Video-Integration: YouTube-IFrame, erst nach Klick eingebettet (kein Cookie-Laden vorher).
// Clip-Fenster über start/end — das „Zusammenfügen“ aus dem Konzept.

export function mountVideo(container, video, startAt, autoplayNow) {
  container.innerHTML = "";

  const frame = document.createElement("div");
  frame.className = "video-frame";

  const effectiveStart = typeof startAt === "number" ? startAt : video.start;

  // Direktstart (z. B. Kapitelsprung): gleich abspielen, sonst Platzhalter
  if (autoplayNow) {
    container.appendChild(frame);
    embedIframe(frame, video, effectiveStart);
    return;
  }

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
  hint.textContent =
    typeof startAt === "number"
      ? `Video startet bei ${fmtClock(startAt)}`
      : "Video starten (Dauer des Auschnitts: " + formatDur(video) + ")";

  placeholder.append(playBtn, hint);
  frame.appendChild(placeholder);
  container.appendChild(frame);

  playBtn.addEventListener("click", () => embedIframe(frame, video, effectiveStart));
}

function embedIframe(frame, video, effectiveStart) {
  const iframe = document.createElement("iframe");
  // nocookie-Domain + Kapitel-Fenster (start/end) + IFrame-API für Kapitelsprünge
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    cc_lang_pref: "de",
    cc_load_policy: "1",
    enablejsapi: "1",
    origin: window.location.origin,
  });
  if (effectiveStart) params.set("start", String(effectiveStart));
  if (video.end) params.set("end", String(video.end));
  iframe.src = `https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params}`;
  iframe.title = video.sourceTitle;
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;
  frame.innerHTML = "";
  frame.appendChild(iframe);
}

function formatDur(video) {
  const sec = (video.end || 0) - (video.start || 0);
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")} min`;
}

function fmtClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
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
