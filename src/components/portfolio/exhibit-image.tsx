"use client";

import Image from "next/image";
import { ExternalLink, Maximize2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useRef, useState } from "react";
import type { Exhibit } from "@/data/case-stories";
import c from "./case.module.css";

export function ExhibitImage({ image }: { image: Exhibit["images"][number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pane = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [open, setOpen] = useState(false);

  function zoom(factor: number) {
    const view = pane.current;
    if (!view) return;
    // Keep the same point in view when zooming into a scrolled document.
    const x = (view.scrollLeft + view.clientWidth / 2) / view.scrollWidth;
    const y = (view.scrollTop + view.clientHeight / 2) / view.scrollHeight;
    setScale(factor);
    requestAnimationFrame(() => {
      view.scrollLeft = x * view.scrollWidth - view.clientWidth / 2;
      view.scrollTop = y * view.scrollHeight - view.clientHeight / 2;
    });
  }

  return (
    <>
      <a className={c.preview} href={image.src} target="_blank" rel="noopener"
        aria-label={image.alt + " 확대 보기"} aria-haspopup="dialog"
        onClick={(event) => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || !dialog.current) return;
          event.preventDefault();
          setScale(1);
          setOpen(true);
          dialog.current.showModal();
          pane.current?.scrollTo(0, 0);
        }}>
        <Image {...image} alt={image.alt} unoptimized />
        <Maximize2 size={32} aria-hidden />
      </a>
      <dialog className={c.viewer} ref={dialog} aria-label={image.alt} onClose={() => setOpen(false)}>
        <div className={c.toolbar}>
          <span>{image.alt}</span>
          <button title="축소" aria-label="축소" disabled={scale === 1} onClick={() => zoom(scale / 2)}><ZoomOut /></button>
          <button title="확대" aria-label="확대" disabled={scale === 4} onClick={() => zoom(scale * 2)}><ZoomIn /></button>
          <a href={image.src} target="_blank" rel="noopener" title="원본 열기" aria-label="원본 열기"><ExternalLink /></a>
          <button title="닫기" aria-label="닫기" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <div className={c.pan} ref={pane} tabIndex={0}>
          {open && <Image {...image} alt={image.alt} unoptimized loading="eager"
            style={scale === 1 ? undefined : {
              width: `min(${scale * 100}%, ${scale * 100 * image.width / image.height}cqh)`,
              height: "auto",
            }} />}
        </div>
      </dialog>
    </>
  );
}
