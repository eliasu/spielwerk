import { gsap, ready, reduced, revealHeading, revealUp } from "../motion";

const rotations = [-4, 3, -2, 5, -3, 2];
const speeds = [0.6, 1.2, 0.3, 1.6, 0.8, 1.4];

for (const werkstatt of document.querySelectorAll<HTMLElement>(".content-werkstatt_wrap")) {
  const collage = werkstatt.querySelector<HTMLElement>(".content-werkstatt_collage");
  const items = [...werkstatt.querySelectorAll<HTMLElement>(".content-werkstatt_item")];

  ready.then(() => {
    items.forEach((item, i) => gsap.set(item, { rotate: rotations[i % 6] }));
    if (reduced) return;
    revealHeading(werkstatt.querySelector(".heading"));
    revealUp(werkstatt.querySelector(".content-werkstatt_text"));

    const mm = gsap.matchMedia();
    items.forEach((item, i) => {
      const rotate = rotations[i % 6];
      gsap.from(item, { y: 120, rotate: rotate * 3, opacity: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: item, start: "top 95%", once: true } });
      mm.add("(width >= 64rem)", () => {
        gsap.to(item, { yPercent: -speeds[i % 6] * 35, ease: "none", scrollTrigger: { trigger: collage, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
  });
}
