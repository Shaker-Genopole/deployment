import { useCallback, useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Achievement } from "../content";

/** Achievements slider: one photo per event, large side arrows, counter, thumbnails, keyboard and swipe. */
export function Carousel({ items }: { items: Achievement[] }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const count = items.length;
  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);
  const item = items[index];
  const host = new URL(item.url).hostname.replace(/^www\./, "");

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  };
  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Achievements" tabIndex={0} onKeyDown={onKey}>
      <div className="carousel-main">
        <button type="button" className="carousel-arrow" aria-label="Previous achievement" onClick={() => go(-1)}>
          ‹
        </button>
        <div className="carousel-stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} aria-live="polite">
          <a className="carousel-media" key={index} href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`${item.title}: open on ${host}`}>
            <span className="media-frame">
              <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} />
              {item.video && (
                <span className="play-badge" aria-hidden="true">
                  ▶
                </span>
              )}
              <span className="link-chip">
                {item.video ? "Watch on " : ""}
                {host} ↗
              </span>
            </span>
          </a>
          <span className="carousel-count">
            {index + 1} / {count}
          </span>
        </div>
        <button type="button" className="carousel-arrow" aria-label="Next achievement" onClick={() => go(1)}>
          ›
        </button>
      </div>

      <div className="carousel-caption">
        <span className="dates">{item.date}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </div>

      <div className="carousel-thumbs" role="tablist" aria-label="Choose an event">
        {items.map((a, i) => (
          <button
            key={a.title}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={a.title}
            className={i === index ? "active" : undefined}
            onClick={() => setIndex(i)}
          >
            <img src={a.image.src} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
