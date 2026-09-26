import { gsap, SplitText, ready, reduced } from "../motion";

for (const intro of document.querySelectorAll<HTMLElement>(".section-intro_wrap")) {
  const words = [...intro.querySelectorAll<HTMLElement>(".section-intro_word")];
  const q = (selector: string) => intro.querySelectorAll(selector);

  ready.then(() => {
    if (reduced) return;
    const chars = words.flatMap((word) => SplitText.create(word, { type: "chars", mask: "chars", charsClass: "section-intro_char" }).chars);

    gsap
      .timeline({ defaults: { ease: "expo.out" } })
      .from(chars, { yPercent: 105, duration: 1.4, stagger: 0.045 }, 0.1)
      .from(q(".section-intro_cards"), { y: () => window.innerHeight * 0.7, rotate: 4, duration: 1.6 }, 0.35)
      .from(q(".section-intro_foot > *"), { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.9)
      .from(".site-header_blend, .site-header_actions", { y: -30, opacity: 0, duration: 1 }, 0.9);

    // The intro stays put while the projects slide over it; the cards fan out and the title splits
    gsap
      .timeline({ scrollTrigger: { trigger: intro, start: "top top", end: "bottom top", scrub: 0.6, pin: true, pinSpacing: false } })
      .to(words[0], { xPercent: -45, ease: "none" }, 0)
      .to(words[1], { xPercent: 45, ease: "none" }, 0)
      .to(q(".section-intro_card.is-left"), { x: () => -window.innerWidth * 0.2, y: () => -window.innerHeight * 0.08, rotate: -16, ease: "none" }, 0)
      .to(q(".section-intro_card.is-right"), { x: () => window.innerWidth * 0.2, y: () => -window.innerHeight * 0.08, rotate: 16, ease: "none" }, 0)
      .to(q(".section-intro_card.is-main"), { y: () => -window.innerHeight * 0.14, scale: 1.12, ease: "none" }, 0)
      .to(q(".section-intro_foot"), { opacity: 0, y: 30, ease: "none", duration: 0.3 }, 0)
      .to(q(".section-intro_stage"), { scale: 0.9, opacity: 0.35, ease: "power1.in" }, 0);
  });
}
