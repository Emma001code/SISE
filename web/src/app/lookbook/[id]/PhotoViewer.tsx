"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";

type PhotoViewerProps = { src: string; alt: string; onClose: () => void };
type Point = { x: number; y: number };
const initialView = { x: 0, y: 0, scale: 1 };
const maxZoom = 4;
const control = "grid size-11 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl leading-none hover:bg-white/20 focus-visible:outline-sise-orange disabled:cursor-default disabled:opacity-35";

function gesture(points: Map<number, Point>) {
  const [a, b = a] = points.values();
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    distance: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
  };
}

function position(event: PointerEvent<HTMLDivElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  return {
    x: event.clientX - box.left - box.width / 2,
    y: event.clientY - box.top - box.height / 2,
  };
}

export function PhotoViewer({ src, alt, onClose }: PhotoViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, Point>());
  const [view, setView] = useState(initialView);

  useLayoutEffect(() => {
    const modal = dialog.current!;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    modal.showModal();
    function reset() {
      pointers.current.clear();
      setView(initialView);
    }
    window.addEventListener("resize", reset);
    return () => {
      window.removeEventListener("resize", reset);
      modal.close();
      document.body.style.overflow = overflow;
    };
  }, []);

  function zoom(factor: number, from: Point = initialView, to: Point = initialView) {
    const photo = image.current;
    if (!photo?.naturalWidth) return;
    const { clientWidth: width, clientHeight: height, naturalWidth, naturalHeight } = photo;
    const fit = Math.min(width / naturalWidth, height / naturalHeight);

    setView((prev) => {
      const scale = Math.max(1, Math.min(maxZoom, prev.scale * factor));
      if (scale === 1) return initialView;
      // Keep the point beneath the fingers fixed, without panning past an image edge.
      function pan(axis: "x" | "y", size: number, viewport: number) {
        const limit = Math.max(0, (size * fit * scale - viewport) / 2);
        const offset = to[axis] + (prev[axis] - from[axis]) * scale / prev.scale;
        return Math.min(limit, Math.max(-limit, offset));
      }
      return { scale, x: pan("x", naturalWidth, width), y: pan("y", naturalHeight, height) };
    });
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const active = pointers.current;
    if (!active.has(event.pointerId)) return;
    const before = gesture(active);
    active.set(event.pointerId, position(event));
    const after = gesture(active);
    zoom(after.distance / before.distance, before, after);
  }

  return (
    <dialog
      ref={dialog}
      aria-label={alt}
      onCancel={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-sise-black p-0 text-white backdrop:bg-sise-black"
    >
      <div className="flex h-full flex-col">
        <div
          className={`relative min-h-0 flex-1 touch-none overflow-hidden select-none ${view.scale > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
          onPointerDown={(event) => {
            if (event.button !== 0 || pointers.current.size >= 2) return;
            pointers.current.set(event.pointerId, position(event));
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={move}
          onLostPointerCapture={(event) => pointers.current.delete(event.pointerId)}
        >
          <Image
            ref={image}
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 767px) 100vw, 1080px"
            loading="eager"
            draggable={false}
            className="pointer-events-none object-contain"
            style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
          />
        </div>
        <button
          type="button"
          aria-label="Close photo"
          onTouchEnd={(event) => {
            // A fast pan can suppress the next synthetic click on touch screens.
            event.preventDefault();
            onClose();
          }}
          onClick={onClose}
          className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 grid size-11 cursor-pointer place-items-center rounded-full bg-black/70 text-3xl hover:bg-black focus-visible:outline-sise-orange"
        >
          ×
        </button>
        <div className="flex items-center justify-center gap-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <button type="button" className={control} aria-label="Zoom out" disabled={view.scale === 1} onClick={() => zoom(1 / 1.5)}>−</button>
          <output className="w-14 text-center text-sm tabular-nums">{Math.round(view.scale * 100)}%</output>
          <button type="button" className={control} aria-label="Zoom in" disabled={view.scale === maxZoom} onClick={() => zoom(1.5)}>+</button>
        </div>
      </div>
    </dialog>
  );
}
