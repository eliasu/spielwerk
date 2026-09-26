import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

export { gsap, ScrollTrigger, SplitText };

export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Components start their timelines on this, in import order: pinned sections must be set up top to bottom.
export const ready: Promise<unknown> = document.fonts ? document.fonts.ready : Promise.resolve();

export function revealHeading(el: Element | null) {
  if (!el || reduced) return;
  gsap.fromTo(
    el,
    { clipPath: "inset(0% 0% 100% 0%)", y: 60 },
    {
      clipPath: "inset(0% 0% -20% 0%)",
      y: 0,
      duration: 1.3,
      ease: "expo.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    },
  );
}

export function revealUp(targets: Element | Element[] | null, trigger?: Element | null, y = 48) {
  const list = Array.isArray(targets) ? targets : targets ? [targets] : [];
  if (!list.length || reduced) return;
  gsap.from(list, {
    y,
    opacity: 0,
    duration: 1.2,
    ease: "expo.out",
    stagger: 0.08,
    scrollTrigger: { trigger: trigger ?? list[0], start: "top 88%", once: true },
  });
}

export function revealClip(el: Element | null, trigger?: Element | null) {
  if (!el || reduced) return;
  gsap.fromTo(
    el,
    { clipPath: "inset(100% 0% 0% 0%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      duration: 1.4,
      ease: "expo.inOut",
      scrollTrigger: { trigger: trigger ?? el, start: "top 90%", once: true },
    },
  );
}
