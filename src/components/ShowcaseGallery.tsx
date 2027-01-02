import { type TouchEvent, useEffect, useRef, useState } from "react";
import type { ShowcaseMedia, StackVariant } from "../types";

interface Props {
  images: ShowcaseMedia[];
  variant: StackVariant;
  aspectRatio: string;
}

export default function ShowcaseGallery({ images, variant, aspectRatio }: Props) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [inView, setInView] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const horizontalLock = useRef<boolean | null>(null);

  const len = images.length;
  const current = images[activeIdx] ?? images[0];

  const prev = () => setActiveIdx((i) => (i - 1 + len) % len);
  const next = () => setActiveIdx((i) => (i + 1) % len);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    Object.entries(videoRefs.current).forEach(([idxStr, video]) => {
      if (!video) return;
      if (Number(idxStr) === activeIdx && inView) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [activeIdx, inView]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStart.current = { x: t.clientX, y: t.clientY };
    horizontalLock.current = null;
    setIsDragging(true);
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t || !touchStart.current) return;
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;

    if (horizontalLock.current === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      horizontalLock.current = Math.abs(dx) >= Math.abs(dy);
    }

    if (horizontalLock.current) {
      setDragX(dx);
    }
  };

  const handleTouchEnd = () => {
    if (horizontalLock.current && Math.abs(dragX) > 42) {
      if (dragX < 0) {
        next();
      } else {
        prev();
      }
    }
    touchStart.current = null;
    horizontalLock.current = null;
    setIsDragging(false);
    setDragX(0);
  };

  return (
    <div className={`stack-wrap stack-${variant}`}>
      <div
        ref={stageRef}
        className="stack-stage"
        style={{ aspectRatio }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
      >
        {images.map((item, idx) => {
          const offset = (idx - activeIdx + len) % len;
          const depthClass =
            offset === 0
              ? "is-front"
              : offset === 1
                ? "is-mid"
                : offset === 2
                  ? "is-back"
                  : "is-hidden";

          const frontDragStyle =
            offset === 0 && isDragging && dragX !== 0
              ? {
                  transform: `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.03}deg)`,
                  transition: "none",
                }
              : undefined;

          return (
            <button
              key={item.src}
              type="button"
              className={`stack-card ${depthClass}`}
              style={frontDragStyle}
              onClick={() => (offset === 0 ? next() : setActiveIdx(idx))}
              aria-label={
                offset === 0
                  ? `${item.caption} — click for next item`
                  : `Bring ${item.caption} to front`
              }
            >
              <div className="stack-window-bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="stack-img-box">
                {item.type === "video" ? (
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={item.src}
                    poster={item.poster}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={item.alt}
                  />
                ) : (
                  <img src={item.src} alt={item.alt} loading="lazy" />
                )}
              </div>
            </button>
          );
        })}

        <span className="stack-hover-hint" aria-hidden="true">
          Click to view next &rarr;
        </span>
      </div>

      <div className="stack-controls">
        <div className="stack-meta">
          <span className="stack-index">
            0{activeIdx + 1} / 0{len}
          </span>
          <span className="stack-caption">{current.caption}</span>
        </div>

        <div className="stack-actions">
          <div className="stack-dots" role="tablist" aria-label="Select screen">
            {images.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                aria-label={item.caption}
                className={`stack-dot${idx === activeIdx ? " active" : ""}`}
                onClick={() => setActiveIdx(idx)}
              />
            ))}
          </div>
          <span className="stack-hint-desktop">Click card</span>
          <span className="stack-hint-mobile">Swipe card</span>
        </div>
      </div>
    </div>
  );
}
