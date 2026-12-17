"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { formatCount, parseCount } from "@/lib/count";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);

// The OS "reduce motion" setting is deliberately ignored (owner's choice): everyone gets the motion.
const MOTION = "all";
const DESKTOP = "(pointer: fine)";

/* The first page waits for the preloader; later pages wait for the page-transition curtain. */
let releaseIntro: () => void = () => {};
let introReady = new Promise<void>((r) => (releaseIntro = r));
let lastPath: string | null = null; // compare paths, not a flag: dev Strict Mode runs effects twice
let headerHidden = false;
/** Undoes the current page's GSAP DOM changes (pin wrappers, split text) before React swaps pages. */
let leavePage: (() => void) | null = null;
let leaving = false;
let markSpin: gsap.core.Tween | null = null; // sun spinning on the curtain while the next page loads

/**
 * All page motion lives here, driven by data attributes so pages stay server components:
 *  data-intro="split|fade|media|pop"  above-the-fold entrance, played once the preloader lifts
 *  data-split          heading lines rise out of a mask on scroll
 *  data-reveal         element rises on scroll
 *  data-stagger[=tilt] children rise one after another on scroll
 *  data-clip           image wipes up from the bottom while its photo settles
 *  data-parallax       image drifts inside its frame while scrolling
 *  data-count          number counts up from 0
 *  data-hscroll        (desktop) section pins and its [data-hscroll-track] slides sideways
 *  data-marquee        endless band that speeds up / reverses with scroll velocity
 *  data-expand         block grows from an inset card to full bleed as it scrolls in
 *  data-hero           hero content drifts apart as you scroll away
 *  data-magnetic       (desktop) button leans toward the pointer
 *  data-words          paragraph lights up word by word while scrolling
 *  data-pop-group      its [data-pop] icons/stars pop in one by one
 *  data-tilt           (desktop) card tilts in 3D under the pointer
 *  data-depth="n"      (desktop) hero layer shifts n px with the pointer
 * Plus, site-wide: preloader on every load, curtain between pages, scroll progress bar,
 * auto-hiding header, logo sun turning with scroll, cursor follower, footer slide-up.
 */
export function Motion() {
  const pathname = usePathname();
  const router = useRouter();

  // Page transitions: internal links cover the page with the curtain, undo every GSAP DOM
  // change underneath it, then navigate (React must never find split/pinned DOM it didn't make).
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (
        !a ||
        (a.target && a.target !== "_self") ||
        a.hasAttribute("download")
      )
        return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname)
        return;
      e.preventDefault();
      e.stopPropagation(); // keep Next's <Link> handler from navigating before the cover
      if (leaving) return;
      leaving = true;
      const localeChange =
        url.pathname.split("/")[1] !== location.pathname.split("/")[1];
      coverPage(() => {
        if (localeChange) return location.assign(url.href); // fresh load, own preloader
        leavePage?.();
        ScrollSmoother.get()?.scrollTop(0);
        window.scrollTo(0, 0);
        router.push(url.pathname + url.search + url.hash);
      });
    };
    const onPop = () => leavePage?.(); // back/forward: runs before React re-renders
    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, [router]);

  // Once per document: smooth scroll, preloader, auto-hiding header.
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(DESKTOP, () => {
      const smoother = ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1,
      });
      return () => smoother.kill();
    });

    mm.add(DESKTOP, () => cursorFollower());

    mm.add(MOTION, () => {
      runPreloader();

      const toEnd = { start: 0, end: "max", scrub: 0.3 };
      gsap.to("[data-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: toEnd,
      });
      gsap.to("[data-header] a svg", {
        rotate: 540,
        ease: "none",
        scrollTrigger: { ...toEnd, scrub: 1 },
      });
      const bar = document.querySelector("[data-mobile-bar]");
      if (bar) {
        gsap.set(bar, { yPercent: 110 });
        introReady.then(() =>
          gsap.to(bar, {
            yPercent: 0,
            duration: 1,
            ease: "expo.out",
            delay: 0.6,
          }),
        );
      }

      const header = document.querySelector<HTMLElement>("[data-header]");
      if (!header) return;
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate(self) {
          const menuOpen = header.querySelector('[aria-expanded="true"]');
          const hide = !menuOpen && self.direction === 1 && self.scroll() > 240;
          if (hide === headerHidden) return;
          headerHidden = hide;
          gsap.to(header, {
            yPercent: hide ? -100 : 0,
            duration: hide ? 0.45 : 0.6,
            ease: hide ? "power3.in" : "expo.out",
            overwrite: true,
          });
        },
      });
    });

    return () => mm.revert();
  }, []);

  // Per page: rebuilt on every navigation, fully reverted on the way out.
  useGSAP(
    (_, contextSafe) => {
      if (lastPath !== null && lastPath !== pathname)
        introReady = pageCurtain();
      lastPath = pathname;
      leaving = false;
      let alive = true;
      const mm = gsap.matchMedia();
      const restore: (() => void)[] = [];

      mm.add(MOTION, () => {
        const intro = contextSafe!(() => {
          if (alive) buildIntro();
        });
        // Created after the curtain lifts, so in-view blocks don't play unseen behind it.
        const scroll = contextSafe!(() => {
          if (!alive) return;
          buildScroll(restore);
          ScrollTrigger.refresh();
        });
        // Split lines only once the real font is in, or line breaks would be wrong.
        document.fonts.ready
          .then(intro)
          .then(() => introReady)
          .then(scroll);
      });

      mm.add("(min-width: 1024px)", () => buildHorizontal());
      mm.add(DESKTOP, () => buildPointer(restore));

      let cleaned = false;
      const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        alive = false;
        restore.forEach((fn) => fn());
        mm.revert();
      };
      leavePage = cleanup;
      return cleanup;
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}

/* ------------------------------------------------------------------ */

const all = <T extends HTMLElement = HTMLElement>(
  sel: string,
  root: ParentNode = document,
) => Array.from(root.querySelectorAll<T>(sel));
const isRtl = () => document.documentElement.dir === "rtl";

/** Split into masked lines; reverts to plain text when done so it re-wraps on resize. */
function lines(el: HTMLElement) {
  const split = SplitText.create(el, { type: "lines", mask: "lines" });
  gsap.set(el, { autoAlpha: 1 });
  return split;
}

function runPreloader() {
  const pl = document.querySelector<HTMLElement>(".preloader");
  if (!pl || getComputedStyle(pl).display === "none") return releaseIntro();

  pl.style.animation = "none"; // JS runs: cancel the CSS safety timeout
  const smoother = ScrollSmoother.get();
  smoother?.paused(true);
  document.documentElement.style.overflow = "hidden";

  const count = pl.querySelector<HTMLElement>("[data-pl-count]")!;
  const bar = pl.querySelector<HTMLElement>("[data-pl-bar]")!;
  const mark = pl.querySelector<HTMLElement>("[data-pl-mark]")!;
  const name = SplitText.create(pl.querySelector("[data-pl-name]"), {
    type: "words", // never chars: it would break Arabic letter joining
    mask: "words",
  });
  const n = { v: 0 };
  const render = () => {
    count.textContent = String(Math.round(n.v));
    bar.style.transform = `scaleX(${n.v / 100})`;
  };

  // Wait for fonts + hero photo (capped) so the page is really ready behind the curtain.
  const heroImg = document.querySelector<HTMLImageElement>(
    "[data-intro='media'] img",
  );
  const ready = Promise.race([
    Promise.all([document.fonts.ready, heroImg?.decode().catch(() => {})]),
    new Promise((r) => setTimeout(r, 2500)),
  ]);

  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(mark, { scale: 0.5, rotate: -140, autoAlpha: 0, duration: 1.4 })
    .from(name.words, { yPercent: 110, duration: 1.1, stagger: 0.07 }, 0.15)
    .from(count, { yPercent: 40, autoAlpha: 0, duration: 1 }, 0.1)
    .to(n, { v: 84, duration: 1.5, ease: "power2.inOut", onUpdate: render }, 0)
    .addPause(1.5, () => {
      ready.then(() => tl.play());
    })
    .to(n, { v: 100, duration: 0.45, ease: "power2.out", onUpdate: render })
    .to(
      [mark, ...name.words, bar.parentElement, count],
      {
        yPercent: -120,
        autoAlpha: 0,
        duration: 0.7,
        ease: "power3.in",
        stagger: 0.03,
      },
      "+=0.1",
    )
    .to(
      all(".pl-col", pl),
      {
        yPercent: -100,
        duration: 1.1,
        ease: "expo.inOut",
        stagger: { each: 0.07, from: isRtl() ? "end" : "start" },
      },
      "-=0.25",
    )
    .add(() => {
      releaseIntro(); // hero starts rising while the last columns are still leaving
    }, "-=0.75")
    .add(() => {
      pl.style.display = "none";
      document.documentElement.style.overflow = "";
      smoother?.paused(false);
      name.revert();
    });
}

/** Leaving a page: the preloader columns rise from the bottom to cover it, then `done` runs. */
function coverPage(done: () => void) {
  const pl = document.querySelector<HTMLElement>(".preloader");
  const main = document.getElementById("main");
  if (!pl || !main) return done();
  pl.classList.add("is-transition");
  pl.style.display = "";
  const mark = pl.querySelector("[data-pt-mark]");
  // OUT: the page sinks back and dims around the middle of the screen...
  const originY = innerHeight / 2 - main.getBoundingClientRect().top;
  gsap
    .timeline({ onComplete: done })
    .to(
      main,
      {
        y: -90,
        scale: 0.94,
        opacity: 0.35,
        transformOrigin: `50% ${originY}px`,
        duration: 0.8,
        ease: "power3.in",
      },
      0,
    )
    // ...while the columns rise over it, then the sun lands in the middle.
    .fromTo(
      all(".pl-col", pl),
      { yPercent: 100 },
      {
        yPercent: 0,
        duration: 0.8,
        ease: "expo.inOut",
        stagger: { each: 0.06, from: isRtl() ? "end" : "start" },
      },
      0.05,
    )
    .fromTo(
      mark,
      { scale: 0.3, rotate: -120, autoAlpha: 0 },
      {
        scale: 1,
        rotate: 0,
        autoAlpha: 1,
        duration: 0.55,
        ease: "back.out(1.8)",
      },
      0.6,
    )
    .add(() => {
      markSpin = gsap.to(mark, {
        rotate: "+=360",
        duration: 2.4,
        ease: "none",
        repeat: -1,
      });
    });
}

/** Arriving on a page: the columns (already covering after coverPage) sweep away upward. */
function pageCurtain() {
  const pl = document.querySelector<HTMLElement>(".preloader");
  if (!pl) return Promise.resolve();
  headerHidden = false;
  gsap.set("[data-header]", { yPercent: 0 });
  pl.classList.add("is-transition");
  pl.style.display = "";
  const cols = all(".pl-col", pl);
  const mark = pl.querySelector("[data-pt-mark]");
  const main = document.getElementById("main");
  markSpin?.kill();
  return new Promise<void>((done) => {
    gsap
      .timeline({
        onComplete: () => {
          pl.style.display = "none";
          gsap.set(main, { clearProps: "transform,opacity" });
          ScrollTrigger.refresh(); // positions were measured while the page was still rising
        },
      })
      .set(cols, { yPercent: 0 })
      .set(main, { y: 160, scale: 1, opacity: 1, transformOrigin: "50% 0%" })
      // IN: the sun shrinks away, the columns lift, the new page rises into place.
      .to(mark, {
        scale: 0.3,
        rotate: "+=90",
        autoAlpha: 0,
        duration: 0.4,
        ease: "power3.in",
      })
      .to(
        cols,
        {
          yPercent: -100,
          duration: 0.95,
          ease: "expo.inOut",
          stagger: { each: 0.06, from: isRtl() ? "end" : "start" },
        },
        0.2,
      )
      .to(main, { y: 0, duration: 1.3, ease: "expo.out" }, 0.45)
      .add(done, 0.6);
  });
}

function cursorFollower() {
  const dot = document.querySelector<HTMLElement>("[data-cursor]");
  if (!dot) return;
  const x = gsap.quickTo(dot, "x", { duration: 0.35, ease: "power3.out" });
  const y = gsap.quickTo(dot, "y", { duration: 0.35, ease: "power3.out" });
  const hot = "a, button, summary, label, input, select, textarea, [data-tilt]";
  const move = (e: PointerEvent) => {
    x(e.clientX);
    y(e.clientY);
    gsap.to(dot, { opacity: 1, duration: 0.3, overwrite: "auto" });
  };
  const over = (e: PointerEvent) => {
    const grow = (e.target as Element).closest?.(hot);
    gsap.to(dot, {
      scale: grow ? 3.4 : 1,
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  };
  const out = () =>
    gsap.to(dot, { opacity: 0, duration: 0.3, overwrite: "auto" });
  window.addEventListener("pointermove", move);
  document.addEventListener("pointerover", over);
  document.documentElement.addEventListener("pointerleave", out);
  return () => {
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerover", over);
    document.documentElement.removeEventListener("pointerleave", out);
  };
}

function buildIntro() {
  const items = all("[data-intro]");
  if (!items.length) return;
  const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
  const splits: SplitText[] = [];

  items.forEach((el, i) => {
    const at = i * 0.09;
    switch (el.dataset.intro) {
      case "split": {
        const s = lines(el);
        splits.push(s);
        tl.from(
          s.lines,
          { yPercent: 110, rotate: 2, duration: 1.4, stagger: 0.11 },
          at,
        );
        break;
      }
      case "media": {
        gsap.set(el, { autoAlpha: 1 });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0% round 1.75rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
            duration: 1.6,
            ease: "expo.inOut",
          },
          at,
        ).from(
          el.querySelector("img"),
          { scale: 1.5, duration: 2.2 },
          at + 0.15,
        );
        break;
      }
      case "pop":
        tl.from(
          el,
          { scale: 0.4, rotate: -35, autoAlpha: 0, duration: 1.6 },
          at + 0.5,
        );
        break;
      default:
        tl.from(
          el,
          { y: 50, autoAlpha: 0, duration: 1.3, ease: "power3.out" },
          at + 0.15,
        );
    }
  });
  tl.eventCallback("onComplete", () => splits.forEach((s) => s.revert()));
  introReady.then(() => tl.play());
  // Later pages in the same visit don't wait for anything.
  introReady.then(() => (introReady = Promise.resolve()));

  // Hero: as you scroll away, text lifts and fades while the photo sinks.
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (hero) {
    const st = {
      trigger: hero,
      start: "top top",
      end: "bottom top",
      scrub: true,
    };
    gsap.to("[data-hero-text]", {
      y: -120,
      opacity: 0.15,
      ease: "none",
      scrollTrigger: st,
    });
    gsap.to("[data-hero-media]", {
      yPercent: 14,
      ease: "none",
      scrollTrigger: st,
    });
  }
}

function buildScroll(restore: (() => void)[]) {
  const once = (trigger: Element, start = "top 86%") => ({
    trigger,
    start,
    once: true,
  });

  all("[data-split]").forEach((el) => {
    const s = lines(el);
    gsap.from(s.lines, {
      yPercent: 110,
      rotate: 2,
      duration: 1.3,
      ease: "expo.out",
      stagger: 0.1,
      scrollTrigger: once(el, "top 90%"),
      onComplete: () => s.revert(),
    });
  });

  all("[data-words]").forEach((el) => {
    const s = SplitText.create(el, { type: "words" }); // words only: keeps Arabic joined
    gsap.fromTo(
      s.words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          end: "bottom 55%",
          scrub: true,
        },
      },
    );
  });

  all("[data-pop-group]").forEach((g) =>
    gsap.from(all("[data-pop]", g), {
      scale: 0.3,
      rotate: -70,
      autoAlpha: 0,
      duration: 1,
      ease: "back.out(2.2)",
      stagger: 0.07,
      delay: 0.25,
      scrollTrigger: once(g),
    }),
  );

  // Footer content settles into place as you reach the bottom. Tablet/desktop only: on phones the
  // stacked footer is so tall that any offset pushes its text over the last section.
  const footer = document.querySelector("footer > div");
  if (footer && matchMedia("(min-width: 768px)").matches)
    gsap.from(footer, {
      y: -110,
      opacity: 0.2,
      ease: "none",
      scrollTrigger: {
        trigger: "footer",
        start: "top bottom",
        end: "bottom bottom",
        scrub: true,
      },
    });

  all("[data-reveal]").forEach((el) =>
    gsap.from(el, {
      y: 60,
      autoAlpha: 0,
      duration: 1.3,
      ease: "power3.out",
      scrollTrigger: once(el, "top 90%"),
    }),
  );

  all("[data-stagger]").forEach((el) => {
    const tilt = el.dataset.stagger === "tilt";
    gsap.from(el.children, {
      y: tilt ? 120 : 80,
      rotate: tilt ? (i) => (i % 2 ? -4 : 4) : 0,
      autoAlpha: 0,
      duration: 1.4,
      ease: "expo.out",
      stagger: 0.12,
      scrollTrigger: once(el),
    });
  });

  all("[data-clip]").forEach((el) => {
    gsap.set(el, { autoAlpha: 1 });
    const tl = gsap.timeline({ scrollTrigger: once(el) });
    tl.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
    ).from(
      el.querySelector("img"),
      { scale: 1.45, duration: 2, ease: "expo.out" },
      0.1,
    );
  });

  all("[data-parallax]").forEach((el) =>
    gsap.fromTo(
      el.querySelector("img"),
      { yPercent: -9, scale: 1.2 },
      {
        yPercent: 9,
        scale: 1.2,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    ),
  );

  all("[data-count]").forEach((el) => {
    const original = el.textContent ?? "";
    const parts = parseCount(original);
    if (!parts) return;
    const n = { v: 0 };
    el.textContent = formatCount(parts, 0);
    restore.push(() => (el.textContent = original));
    gsap.to(n, {
      v: parts.value,
      duration: 2.2,
      ease: "power3.out",
      onUpdate: () => (el.textContent = formatCount(parts, n.v)),
      onComplete: () => (el.textContent = original),
      scrollTrigger: once(el, "top 95%"),
    });
  });

  all("[data-expand]").forEach((el) =>
    gsap.fromTo(
      el,
      {
        clipPath: `inset(7% ${el.dataset.expand || "5%"} 7% ${el.dataset.expand || "5%"} round 2.5rem)`,
      },
      {
        clipPath: "inset(0% 0% 0% 0% round 0rem)",
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "top 20%",
          scrub: true,
        },
      },
    ),
  );

  all("[data-marquee]").forEach((el) => {
    const track = el.firstElementChild as HTMLElement;
    const dir = isRtl() ? 1 : -1;
    const loop = gsap.to(track, {
      xPercent: 50 * dir,
      ease: "none",
      duration: 38,
      repeat: -1,
    });
    loop.totalTime(loop.duration() * 100); // room to run backwards when scrolling up
    const skew = gsap.quickTo(track, "skewX", {
      duration: 0.5,
      ease: "power3.out",
    });
    let settle: ReturnType<typeof setTimeout>;
    ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate(self) {
        const v = self.getVelocity();
        loop.timeScale(self.direction * Math.min(8, 1 + Math.abs(v) / 250));
        gsap.to(loop, {
          timeScale: self.direction,
          duration: 1.4,
          ease: "power2.out",
          overwrite: true,
        });
        skew(gsap.utils.clamp(-12, 12, (v / 220) * dir)); // letters lean into the motion
        clearTimeout(settle);
        settle = setTimeout(() => skew(0), 120); // straighten once scrolling stops
      },
    });
  });
}

function buildHorizontal() {
  all("[data-hscroll]").forEach((el) => {
    const track = el.querySelector<HTMLElement>("[data-hscroll-track]");
    const bar = el.querySelector<HTMLElement>("[data-hscroll-bar]");
    const section = el.closest("section");
    if (!track || !section) return;
    const dist = () => Math.max(0, track.scrollWidth - el.clientWidth);
    const sign = isRtl() ? 1 : -1;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: section,
        start: "center center",
        end: () => "+=" + dist() * 1.1,
        // Pin the inner container, never the <section>: pinning wraps the element in a
        // spacer, and React must always find its own top-level nodes where it left them.
        pin: section.firstElementChild as HTMLElement,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
    tl.to(track, { x: () => sign * dist() }, 0);
    if (bar) tl.fromTo(bar, { scaleX: 0.08 }, { scaleX: 1 }, 0);
  });
}

function buildPointer(restore: (() => void)[]) {
  const main = document.getElementById("main") ?? document;
  const on = (el: Element, type: string, fn: (e: PointerEvent) => void) => {
    el.addEventListener(type, fn as EventListener);
    restore.push(() => el.removeEventListener(type, fn as EventListener));
  };

  all("[data-tilt]", main).forEach((el) => {
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, "rotationX", {
      duration: 0.6,
      ease: "power3.out",
    });
    const ry = gsap.quickTo(el, "rotationY", {
      duration: 0.6,
      ease: "power3.out",
    });
    on(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 12);
      rx(-((e.clientY - r.top) / r.height - 0.5) * 12);
    });
    on(el, "pointerleave", () => {
      rx(0);
      ry(0);
    });
  });

  const hero = document.querySelector<HTMLElement>("[data-hero]");
  if (hero) {
    const layers = all("[data-depth]", hero).map((el) => ({
      d: Number(el.dataset.depth),
      x: gsap.quickTo(el, "x", { duration: 1, ease: "power3.out" }),
      y: gsap.quickTo(el, "y", { duration: 1, ease: "power3.out" }),
    }));
    on(hero, "pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => {
        l.x(px * l.d * 2);
        l.y(py * l.d * 2);
      });
    });
    on(hero, "pointerleave", () =>
      layers.forEach((l) => {
        l.x(0);
        l.y(0);
      }),
    );
  }

  all("[data-magnetic]", main).forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.3);
      y((e.clientY - (r.top + r.height / 2)) * 0.4);
    };
    const leave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 1.1,
        ease: "elastic.out(1, 0.35)",
        overwrite: true,
      });
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    restore.push(() => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.set(el, { clearProps: "x,y" });
    });
  });
}
