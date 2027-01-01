"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/lib/types";
import { caption, number } from "@/lib/frames";
import { Transport } from "./marks";
import styles from "./screening.module.css";

type Props = {
  frames: GalleryItem[];
  start: number;
  reel?: boolean;
  onClose: () => void;
};

export function Screening({ frames, start, reel = false, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [index, setIndex] = useState(start);
  const [running, setRunning] = useState(reel);
  const [video, setVideo] = useState(false);
  const current = frames[index];
  const { title, note, craft } = caption(current);

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (index === frames.length - 1) setRunning(false);
      else setIndex(index + 1);
    }, 4000);
    return () => window.clearTimeout(timer);
  }, [index, frames.length, running]);

  function step(delta: number) {
    setVideo(false);
    setIndex((index + delta + frames.length) % frames.length);
  }
  function toggle() {
    if (!running && index === frames.length - 1) setIndex(0);
    setRunning(!running);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={reel ? "Studio reel" : "Selected work"}
      className={styles.screen}
      onCancel={onClose}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}
    >
      <header>
        <span className="eyebrow">Madox Studioz &nbsp; / &nbsp; {reel ? "Studio reel" : "Selected work"}</span>
        <button className="disc" onClick={onClose} aria-label="Close"><Transport icon="close" /></button>
      </header>
      <div
        key={current.id}
        className={styles.projection}
        onTouchStart={(event) => { touch.current = event.touches[0].clientX; }}
        onTouchEnd={(event) => {
          const delta = touch.current - event.changedTouches[0].clientX;
          if (Math.abs(delta) > 60) step(Math.sign(delta));
        }}
      >
        {video ? (
          <iframe title={title} src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(current.youtubeId)}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        ) : current.url ? (
          <Image src={current.url} alt={current.alt} fill sizes="100vw" loading="eager" className={reel ? styles.zoom : undefined} style={{ animationPlayState: running ? "running" : "paused" }} />
        ) : <span>{current.slot}</span>}
        {!reel && current.youtubeId && !video && (
          <button className="pill" onClick={() => setVideo(true)}><Transport icon="play" /> Play film</button>
        )}
      </div>
      <div className={styles.track} aria-hidden="true">
        {frames.map((item, i) => <i key={item.id} data-current={i === index} data-past={i < index} data-running={running && i === index} />)}
      </div>
      <div className={styles.foot}>
        <div aria-live={running ? "off" : "polite"}>
          <p className="eyebrow">{number(index + 1)} / {number(frames.length)} &nbsp; — &nbsp; {craft}</p>
          <h2>{title}</h2>
        </div>
        {!reel && <p>{note}</p>}
        <div className={styles.controls}>
          <button className="disc" aria-label="Previous frame" onClick={() => step(-1)}><Transport icon="prev" /></button>
          {reel && <button className="disc" aria-label={running ? "Pause reel" : "Play reel"} onClick={toggle}><Transport icon={running ? "pause" : "play"} /></button>}
          <button className="disc" aria-label="Next frame" onClick={() => step(1)}><Transport icon="next" /></button>
        </div>
      </div>
    </dialog>
  );
}
