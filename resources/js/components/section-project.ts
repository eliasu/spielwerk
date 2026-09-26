import { gsap, ScrollTrigger, SplitText, ready, reduced, revealClip, revealHeading, revealUp } from "../motion";

for (const project of document.querySelectorAll<HTMLElement>(".section-project_wrap")) {
  const q = <T extends Element = HTMLElement>(selector: string) => project.querySelector<T>(selector);
  const media = [...project.querySelectorAll<HTMLElement>(".section-project_media")];
  const statement = q(".section-project_statement");

  ready.then(() => {
    if (!reduced) {
      gsap
        .timeline({ scrollTrigger: { trigger: q(".section-project_head"), start: "top 82%", once: true } })
        .from(q(".section-project_kicker"), { y: 20, opacity: 0, duration: 0.8, ease: "expo.out" }, 0)
        .from(q(".section-project_lead"), { y: 30, opacity: 0, duration: 1, ease: "expo.out" }, 0.35);
      revealHeading(q(".section-project_title"));
      revealUp(q(".section-project_body"), null, 40);
      revealUp([...project.querySelectorAll(".section-project_foot > *")], q(".section-project_foot"), 40);

      for (const item of media) {
        revealClip(item);
        const file = item.querySelector(".media_file");
        if (file) {
          gsap.fromTo(file, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: item, start: "top bottom", end: "bottom top", scrub: true } });
        }
      }
    }

    // Layouts with --pin: 1 hold the statement until the last medium has passed it.
    // ScrollTrigger rather than position: sticky, which would stick to the end of the whole grid.
    gsap.matchMedia().add("(width >= 64rem)", () => {
      if (!statement || getComputedStyle(statement).getPropertyValue("--pin").trim() !== "1") return;
      const last = media.reduce((a, b) => (b.getBoundingClientRect().bottom > a.getBoundingClientRect().bottom ? b : a));
      const top = () => window.innerHeight * 0.22;
      ScrollTrigger.create({
        trigger: statement,
        start: () => `top ${top()}px`,
        endTrigger: last,
        end: () => `bottom ${top() + statement.offsetHeight}px`,
        pin: true,
        pinSpacing: false,
        invalidateOnRefresh: true,
      });
    });

    // The statement lights up word by word
    if (statement) {
      const split = SplitText.create(statement, { type: "words" });
      gsap.fromTo(split.words, { opacity: 0.12 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true } });
    }
  });
}
