import { useEffect, useRef, useState } from "react";

interface Props {
  title: string;
  videoWebm: string;
  poster: string;
  reelLabel: string;
}

export default function ShowcaseVideo({ title, videoWebm, poster, reelLabel }: Props) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const frameEl = frameRef.current;
    const videoEl = videoRef.current;
    if (!frameEl || !videoEl || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPaused && videoEl.paused) {
            void videoEl.play().then(() => setPaused(false)).catch(() => {});
          }
        } else if (!videoEl.paused) {
          videoEl.pause();
          setPaused(true);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(frameEl);
    return () => observer.disconnect();
  }, [userPaused]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      setUserPaused(false);
      void el.play().then(() => setPaused(false)).catch(() => {});
    } else {
      setUserPaused(true);
      el.pause();
      setPaused(true);
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    setProgress(Math.min(100, (el.currentTime / el.duration) * 100));
  };

  return (
    <div ref={frameRef} className="video-card-frame">
      <div className="video-window-bar">
        <span className="video-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="video-title-bar">{title}</span>
        <span className="video-reel-badge">
          <i className="reel-dot" aria-hidden="true" />
          {reelLabel}
        </span>
      </div>

      <div className="video-progress-track" aria-hidden="true">
        <div className="video-progress-fill" style={{ width: `${progress.toFixed(1)}%` }} />
      </div>

      <div className="video-stage">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          onClick={togglePlay}
          onTimeUpdate={handleTimeUpdate}
          aria-label={`${title} 20-second UI walkthrough`}
        >
          <source src={videoWebm} type="video/webm" />
        </video>

        <button
          type="button"
          className="video-toggle-btn"
          onClick={togglePlay}
          aria-label={paused ? `Play ${title} walkthrough` : `Pause ${title} walkthrough`}
        >
          {paused ? (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <path d="M2.5 1.5l8 4.5-8 4.5V1.5z" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
              <rect x="2" y="1.5" width="3" height="9" rx="0.8" />
              <rect x="7" y="1.5" width="3" height="9" rx="0.8" />
            </svg>
          )}
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
    </div>
  );
}
