import { useEffect, useRef, useState } from "react";
import { demos } from "../demos";

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;
const clock = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

/** Recorded walkthroughs of the verification console, one per use case, with a clickable step timeline. */
export function DemoVideos() {
  const [index, setIndex] = useState(0);
  const [time, setTime] = useState(0);
  const video = useRef<HTMLVideoElement>(null);
  const clip = demos[index]!;
  const active = clip.steps.reduce((a, s, i) => (time >= s.t ? i : a), 0);

  useEffect(() => setTime(0), [index]);

  const seek = (t: number) => {
    const el = video.current;
    if (!el) return;
    el.currentTime = t;
    void el.play();
  };

  return (
    <div className="demo">
      <ul className="demo-tabs" role="tablist" aria-label="Use cases">
        {demos.map((d, i) => (
          <li key={d.id}>
            <button role="tab" aria-selected={i === index} className={i === index ? "active" : undefined} onClick={() => setIndex(i)}>
              <span className="demo-num">{i + 1}</span>
              {d.name}
            </button>
          </li>
        ))}
      </ul>
      <div className="demo-stage">
        <video
          key={clip.id}
          ref={video}
          src={asset(`demos/${clip.id}.mp4`)}
          poster={asset(`demos/${clip.id}.jpg`)}
          controls
          muted
          playsInline
          preload="metadata"
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          aria-label={clip.title}
        />
        <div className="demo-side">
          <h3>{clip.title}</h3>
          <p>{clip.summary}</p>
          <ol className="demo-steps">
            {clip.steps.map((s, i) => (
              <li key={s.title} className={i === active ? "active" : undefined}>
                <button onClick={() => seek(s.t)}>
                  <span className="demo-time">{clock(s.t)}</span>
                  <b>{s.title}</b>
                  <span>{s.text}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="demo-note">
        Screen recordings of the verification console in its offline demo mode, about {Math.round(demos.reduce((a, d) => a + d.duration, 0) / 60)}{" "}
        minutes in all. Click a step to jump to it.
      </p>
    </div>
  );
}
