"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { MoveHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Drag-to-compare slider. Pointer events handle mouse/touch drags anywhere on the image;
 * a visually hidden range input provides keyboard and screen-reader control.
 * The "before" is a CSS simulation of the same stock photo (clearly labeled as demo).
 */
export function BeforeAfterSlider({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const t = useTranslations("beforeAfter");
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const demo = useRef<gsap.core.Timeline | null>(null);

  // First time it scrolls into view, the handle sweeps once to show it can be dragged.
  useGSAP(() => {
    const p = { v: 50 };
    const set = () => setPos(Math.round(p.v));
    demo.current = gsap
      .timeline({
        defaults: { ease: "power2.inOut", onUpdate: set },
        scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
        delay: 0.4,
      })
      .to(p, { v: 22, duration: 0.9 })
      .to(p, { v: 78, duration: 1.2 })
      .to(p, { v: 50, duration: 0.8 });
  });
  const stopDemo = () => demo.current?.kill(); // the visitor takes over

  const moveTo = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    setPos(
      Math.round(
        Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)),
      ),
    );
  };

  const badge =
    "absolute top-3 rounded-full bg-ink/70 px-3 py-1 text-sm font-semibold text-white";
  const sizes = "(min-width: 768px) 50vw, 100vw";

  return (
    <div
      ref={ref}
      dir="ltr"
      className="bg-accent-soft shadow-soft relative aspect-[4/3] cursor-ew-resize touch-pan-y overflow-hidden rounded-2xl select-none"
      onPointerDown={(e) => {
        stopDemo();
        e.currentTarget.setPointerCapture(e.pointerId);
        moveTo(e.clientX);
      }}
      onPointerMove={(e) => e.buttons && moveTo(e.clientX)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover"
        draggable={false}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          draggable={false}
          className="object-cover [filter:sepia(0.5)_saturate(0.7)_brightness(0.88)_contrast(0.92)]"
        />
        <span className={`${badge} left-3`}>{t("before")}</span>
      </div>
      <span
        aria-hidden
        className={`${badge} right-3`}
        style={{ opacity: pos > 85 ? 0 : 1 }}
      >
        {t("after")}
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => {
          stopDemo();
          setPos(Number(e.target.value));
        }}
        aria-label={t("sliderLabel", { title })}
        className="peer sr-only"
      />
      <div
        aria-hidden
        className="peer-focus-visible:[&>span]:ring-primary pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:[&>span]:ring-4"
        style={{ left: `${pos}%` }}
      >
        <span className="text-primary absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-white shadow-lg">
          <MoveHorizontal className="size-5" />
        </span>
      </div>
    </div>
  );
}
