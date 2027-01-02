import { useRef, useState } from "react";

interface Props {
  title: string;
  videoWebm: string;
  poster: string;
  reelLabel: string;
}

export default function ShowcaseVideo({ title, videoWebm, poster, reelLabel }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  return (
    <div className="video-card-frame">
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
          aria-label={`${title} 10-second UI walkthrough`}
        >
          <source src={videoWebm} type="video/webm" />
        </video>

        <button
          type="button"
          className="video-toggle-btn"
          onClick={togglePlay}
          aria-label={paused ? `Play ${title} walkthrough` : `Pause ${title} walkthrough`}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
