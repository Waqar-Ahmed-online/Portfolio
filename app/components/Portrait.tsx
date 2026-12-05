"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// How far an iris may travel, as a share of the rendered photo width.
const MAX_X = 4.2 / 640;
const MAX_Y = 2.3 / 640;

const EYES = [
  { key: "left", src: "/eyes/iris-left.png", className: "portrait-eye-left" },
  { key: "right", src: "/eyes/iris-right.png", className: "portrait-eye-right" },
] as const;

// Face expression changes every 5 seconds.
const MOODS = ["neutral", "smile", "shy", "angry", "wink", "surprised", "curious"] as const;

export default function Portrait() {
  const [mood, setMood] = useState<(typeof MOODS)[number]>("neutral");
  const [blink, setBlink] = useState(false);
  const [dragging, setDragging] = useState(false);
  const draggingRef = useRef(false);
  const moodRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const eyeRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const frame = frameRef.current;
    const tilt = tiltRef.current;
    if (!frame || !tilt) return;

    let last: { x: number; y: number } | null = null;
    let raf = 0;

    const lookAt = (point: { x: number; y: number } | null) => {
      const maxX = tilt.offsetWidth * MAX_X;
      const maxY = tilt.offsetWidth * MAX_Y;
      for (const eye of eyeRefs.current) {
        const iris = eye?.firstElementChild as HTMLElement | null;
        if (!eye || !iris) continue;
        if (!point) {
          iris.style.setProperty("--dx", "0px");
          iris.style.setProperty("--dy", "0px");
          continue;
        }
        const box = eye.getBoundingClientRect();
        const dx = point.x - (box.left + box.width / 2);
        const dy = point.y - (box.top + box.height / 2);
        const reach = Math.min(1, Math.hypot(dx, dy) / 240);
        const angle = Math.atan2(dy, dx);
        iris.style.setProperty("--dx", `${Math.cos(angle) * reach * maxX}px`);
        iris.style.setProperty("--dy", `${Math.sin(angle) * reach * maxY}px`);
      }
    };

    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => lookAt(last));
    };

    // Eyes follow the pointer anywhere on the page.
    const onMove = (e: PointerEvent) => {
      last = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onLeaveWindow = () => {
      last = null;
      schedule();
    };

    // The head turns while the pointer is over the photo.
    const onFrameMove = (e: PointerEvent) => {
      const box = frame.getBoundingClientRect();
      const nx = (e.clientX - box.left) / box.width - 0.5;
      const ny = (e.clientY - box.top) / box.height - 0.5;
      tilt.style.transform = `rotateY(${(nx * 36).toFixed(2)}deg) rotateX(${(-ny * 24).toFixed(2)}deg)`;
    };
    const onFrameLeave = () => {
      tilt.style.transform = "rotateX(0deg) rotateY(0deg)";
    };

    // Grab and pull the photo: face shows pain, head follows the pointer, then springs back.
    let start: { x: number; y: number } | null = null;
    const setDrag = (x: number, y: number) => {
      moodRef.current?.style.setProperty("--drag-x", `${x}px`);
      moodRef.current?.style.setProperty("--drag-y", `${y}px`);
    };
    const onDown = (e: PointerEvent) => {
      start = { x: e.clientX, y: e.clientY };
      draggingRef.current = true;
      setDragging(true);
      frame.setPointerCapture(e.pointerId);
    };
    const onDrag = (e: PointerEvent) => {
      if (!start) return;
      const clamp = (v: number) => Math.max(-40, Math.min(40, v * 0.4));
      setDrag(clamp(e.clientX - start.x), clamp(e.clientY - start.y));
    };
    const onUp = () => {
      if (!start) return;
      start = null;
      draggingRef.current = false;
      setDrag(0, 0);
      setDragging(false);
      setMood("surprised"); // "phew" face right after letting go
    };
    frame.addEventListener("pointerdown", onDown);
    frame.addEventListener("pointermove", onDrag);
    frame.addEventListener("pointerup", onUp);
    frame.addEventListener("pointercancel", onUp);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeaveWindow);
    frame.addEventListener("pointermove", onFrameMove);
    frame.addEventListener("pointerleave", onFrameLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
      document.documentElement.removeEventListener("mouseleave", onLeaveWindow);
      frame.removeEventListener("pointermove", onFrameMove);
      frame.removeEventListener("pointerleave", onFrameLeave);
      frame.removeEventListener("pointerdown", onDown);
      frame.removeEventListener("pointermove", onDrag);
      frame.removeEventListener("pointerup", onUp);
      frame.removeEventListener("pointercancel", onUp);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let t: number | undefined;
    const id = window.setInterval(() => {
      if (draggingRef.current) return;
      i = (i + 1) % MOODS.length;
      setBlink(true); // blink, change face while eyes are closed
      t = window.setTimeout(() => {
        setMood(MOODS[i]);
        setBlink(false);
      }, 160);
    }, 5000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div ref={frameRef} className="portrait-frame mx-auto max-w-[440px]">
      <div className="portrait-disc" />
      <div className="portrait-clip">
        <div ref={tiltRef} className="portrait-tilt">
          <div
            ref={moodRef}
            className={`portrait-mood${blink ? " is-blinking" : ""}${dragging ? " is-dragging" : ""}`}
            data-mood={dragging ? "pain" : mood}
          >
            <Image
              src="/waqar.png"
              alt="Portrait of Waqar Ahmed"
              width={640}
              height={640}
              priority
              draggable={false}
              sizes="(min-width: 1024px) 520px, 90vw"
              className="block h-full w-full select-none"
            />
            {/* Face parts: eyebrows, mouth, cheeks. */}
            <span className="portrait-brow-patch" aria-hidden="true" />
            <span className="portrait-brow portrait-brow-l" aria-hidden="true" />
            <span className="portrait-brow portrait-brow-r" aria-hidden="true" />
            <span className="portrait-mouth-patch" aria-hidden="true" />
            <span className="portrait-lip portrait-lip-l" aria-hidden="true" />
            <span className="portrait-lip portrait-lip-r" aria-hidden="true" />
            <span className="portrait-open" aria-hidden="true" />
            <span className="portrait-blush" aria-hidden="true" />
            <span className="portrait-flush" aria-hidden="true" />
            {EYES.map((eye, i) => (
              <span
                key={eye.key}
                ref={(el) => {
                  eyeRefs.current[i] = el;
                }}
                className={`portrait-eye ${eye.className}`}
                aria-hidden="true"
              >
                <span className="portrait-iris">
                  <Image
                    src={eye.src}
                    alt=""
                    width={28}
                    height={28}
                    unoptimized
                    draggable={false}
                    className="block h-full w-full select-none"
                  />
                </span>
                <span className="portrait-lid" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}