"use client";

import { Observer } from "gsap/Observer";
import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { gsap, revealEase } from "@/lib/motion";
import { PhotoViewer } from "./PhotoViewer";

gsap.registerPlugin(Observer);

type Photo = { src: string; label: string };
type GalleryProps = {
  name: string;
  photos: Photo[];
  children: ReactNode;
};

export function StyleGallery({ name, photos, children }: GalleryProps) {
  const [selected, setSelected] = useState(0);
  const [viewing, setViewing] = useState(false);
  const [zooming, setZooming] = useState(false);
  const gallery = useRef<HTMLElement>(null);
  const mainPhoto = useRef<HTMLButtonElement>(null);
  const dragged = useRef(false);
  const image = useRef<HTMLImageElement>(null);
  const lens = useRef<HTMLSpanElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const active = photos[selected];
  const alt = `${name} — ${active.label}`;

  useLayoutEffect(() => {
    const media = gsap.matchMedia(gallery);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const intro = gsap.timeline({ defaults: { ease: revealEase } })
        .fromTo("[data-photos]",
          { clipPath: "inset(100% 0 0)" },
          { clipPath: "inset(0% 0 0)", duration: 1.3, clearProps: "clipPath" })
        .from("[data-thumbnails] button",
          { opacity: 0, y: 10, duration: 0.75, stagger: 0.16 }, 0.48)
        .from("[data-style-details] > *",
          { opacity: 0, x: mobile ? 0 : 12, y: mobile ? 8 : 0, duration: 0.85, stagger: 0.15 }, 0.32);

      const root = gallery.current!;
      const showFocused = () => { intro.progress(1); };
      root.addEventListener("focusin", showFocused, { once: true });
      return () => root.removeEventListener("focusin", showFocused);
    });
    return () => media.revert();
  }, []);

  useEffect(() => {
    if (!mainPhoto.current || photos.length < 2) return;
    let multiTouch = false;
    const swipe = Observer.create({
      target: mainPhoto.current,
      type: "touch",
      lockAxis: true,
      dragMinimum: 10,
      onPress({ event }) {
        multiTouch = "touches" in event && (event as TouchEvent).touches.length > 1;
        dragged.current = multiTouch;
      },
      onDragEnd({ x, startX, y, startY, axis, event }) {
        dragged.current = true;
        if (multiTouch || axis !== "x" || event.type.endsWith("cancel")) return;
        const dx = (x ?? 0) - (startX ?? 0);
        const dy = (y ?? 0) - (startY ?? 0);
        if (Math.abs(dx) < Math.max(36, Math.abs(dy) * 1.25)) return;
        setZooming(false);
        setSelected((i) => (i + (dx < 0 ? 1 : -1) + photos.length) % photos.length);
      },
    });
    return () => swipe.kill();
  }, [photos.length]);

  useEffect(() => {
    if (!zooming) return;
    const hide = () => setZooming(false);
    function dismiss(event: KeyboardEvent) {
      if (event.key === "Escape") hide();
    }
    window.addEventListener("keydown", dismiss);
    window.addEventListener("resize", hide);
    window.addEventListener("scroll", hide);
    return () => {
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("resize", hide);
      window.removeEventListener("scroll", hide);
    };
  }, [zooming]);

  function magnify(event: PointerEvent<HTMLButtonElement>) {
    const photo = image.current;
    const box = lens.current;
    const panel = preview.current;
    if (event.pointerType !== "mouse" || !photo?.naturalWidth || !box || !panel?.clientWidth) return;

    // Match object-contain, including the margins around square and landscape photos.
    const frame = photo.getBoundingClientRect();
    const fit = Math.min(frame.width / photo.naturalWidth, frame.height / photo.naturalHeight);
    const width = photo.naturalWidth * fit;
    const height = photo.naturalHeight * fit;
    const left = (frame.width - width) / 2;
    const top = (frame.height - height) / 2;
    const x = event.clientX - frame.left - left;
    const y = event.clientY - frame.top - top;
    if (x < 0 || y < 0 || x > width || y > height) {
      setZooming(false);
      return;
    }

    // Project the exact patch inside the lens onto the whole details column.
    const scale = Math.max(2.5, panel.clientWidth / width, panel.clientHeight / height);
    const lensWidth = panel.clientWidth / scale;
    const lensHeight = panel.clientHeight / scale;
    const lensX = Math.max(0, Math.min(x - lensWidth / 2, width - lensWidth));
    const lensY = Math.max(0, Math.min(y - lensHeight / 2, height - lensHeight));
    box.style.width = `${lensWidth}px`;
    box.style.height = `${lensHeight}px`;
    box.style.transform = `translate(${left + lensX}px, ${top + lensY}px)`;
    panel.style.backgroundImage = `url("${photo.currentSrc}")`;
    panel.style.backgroundSize = `${width * scale}px ${height * scale}px`;
    panel.style.backgroundPosition = `${-lensX * scale}px ${-lensY * scale}px`;
    setZooming(true);
  }

  return (
    <article ref={gallery} className="grid gap-6 md:grid-cols-[min(42%,clamp(19rem,49svh,26rem))_1fr] md:rounded-2xl md:border md:border-sise-black/10 md:bg-white/75 md:p-5 lg:gap-10 lg:p-7">
      <div className="mx-auto w-full max-w-[min(25rem,55svh)] md:max-w-none">
        <button
          ref={mainPhoto}
          type="button"
          aria-label={`Enlarge ${alt}`}
          aria-haspopup="dialog"
          className="relative block aspect-[3/4] w-full cursor-zoom-in touch-pan-y touch-pinch-zoom overflow-hidden rounded-lg bg-sise-black/5 focus-visible:outline-sise-orange"
          onPointerDown={() => { dragged.current = false; }}
          onPointerEnter={magnify}
          onPointerMove={magnify}
          onPointerLeave={() => setZooming(false)}
          onPointerCancel={() => setZooming(false)}
          onClick={(event) => {
            // Keep keyboard activation while ignoring the click some devices send after a swipe.
            if (dragged.current && event.detail !== 0) return;
            setZooming(false);
            setViewing(true);
          }}
        >
          <span data-photos className="absolute inset-0 isolate">
            {photos.map(({ src }, index) => (
              <Image
                key={src}
                ref={selected === index ? image : null}
                src={src}
                alt={selected === index ? alt : ""}
                aria-hidden={selected !== index}
                fill
                fetchPriority={selected === index ? "high" : "low"}
                loading="eager"
                sizes="(max-width: 767px) 100vw, 1080px"
                draggable={false}
                className={`object-contain mix-blend-plus-lighter ${zooming ? "" : "motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-in-out"} ${selected === index ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </span>
          <span
            ref={lens}
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-0 border border-sise-orange bg-white/25 ${zooming ? "visible" : "invisible"}`}
          />
          <span
            aria-hidden="true"
            className={`absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-white/90 text-sise-black ${zooming ? "invisible" : ""}`}
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6">
              <circle cx="10.5" cy="10.5" r="7" />
              <path d="m16 16 5 5M10.5 7.5v6m-3-3h6" />
            </svg>
          </span>
        </button>

        <div data-thumbnails role="group" aria-label="Garment photos" className="mt-3 flex justify-center gap-3">
          {photos.map(({ src, label }, index) => (
            <button
              key={src}
              type="button"
              aria-label={`Show ${label} photo`}
              aria-pressed={selected === index}
              onClick={() => {
                setZooming(false);
                setSelected(index);
              }}
              className="cursor-pointer rounded-md border-2 border-transparent p-0.5 motion-safe:transition-colors hover:border-sise-orange/50 focus-visible:outline-sise-black aria-pressed:border-sise-orange"
            >
              <Image src={src} alt="" width={56} height={64} className="h-16 w-14 rounded-sm object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="relative min-w-0" onFocusCapture={() => setZooming(false)}>
        <div data-style-details>{children}</div>
        <div
          ref={preview}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 hidden overflow-hidden rounded-lg bg-sise-cream bg-no-repeat md:block ${zooming ? "visible" : "invisible"}`}
        />
      </div>
      {viewing && <PhotoViewer src={active.src} alt={alt} onClose={() => setViewing(false)} />}
    </article>
  );
}
