import { gsap, ready, reduced, revealClip, revealHeading, revealUp } from "../motion";

for (const team of document.querySelectorAll<HTMLElement>(".content-team_wrap")) {
  ready.then(() => {
    if (reduced) return;
    revealHeading(team.querySelector(".content-team_heading"));
    revealUp(team.querySelector(".content-team_text"));
    for (const person of team.querySelectorAll<HTMLElement>(".content-team_person")) {
      revealClip(person.querySelector(".content-team_portrait"), person);
      gsap.from(person.querySelectorAll(".content-team_name, .content-team_role, .content-team_person-text"), {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
        delay: 0.4,
        scrollTrigger: { trigger: person, start: "top 88%", once: true },
      });
    }
  });
}
