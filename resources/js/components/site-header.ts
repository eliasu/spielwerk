import { gsap, ScrollTrigger, ready } from "../motion";

const root = document.documentElement;
const pad = (n: number) => String(n).padStart(2, "0");

// Chapter numbers run on, so a new project renumbers everything after it
const chapters = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
chapters.forEach((chapter, i) => {
  chapter.dataset.num = pad(i);
  chapter.querySelectorAll(".js-chapter-num").forEach((el) => (el.textContent = pad(i)));
});

// Light / dark mode; the first value is set by the inline script in the layout
const toggle = document.querySelector<HTMLButtonElement>(".site-header_mode");
const toggleLabel = document.querySelector<HTMLElement>(".site-header_mode-label");
const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');

function renderMode() {
  const dark = root.classList.contains("theme-dark");
  toggle?.setAttribute("aria-pressed", String(dark));
  toggle?.setAttribute("aria-label", dark ? "Helles Design einschalten" : "Dunkles Design einschalten");
  if (toggleLabel) toggleLabel.textContent = dark ? "Dunkel" : "Hell";
  if (themeColor) themeColor.content = dark ? "#2e251e" : "#eee7da";
}

if (toggle) {
  renderMode();
  toggle.addEventListener("click", () => {
    root.classList.toggle("theme-dark");
    try {
      localStorage.setItem("spielwerk-mode", root.classList.contains("theme-dark") ? "dark" : "light");
    } catch {
      /* storage blocked */
    }
    renderMode();
  });
}

// Chapter indicator, section tone and progress bar
const now = document.querySelector<HTMLElement>(".site-header_now");
const num = document.querySelector<HTMLElement>(".site-header_num");
const name = document.querySelector<HTMLElement>(".site-header_name");

function setChapter(chapter: HTMLElement) {
  root.dataset.project = chapter.dataset.project ?? "";
  const tone = getComputedStyle(chapter).getPropertyValue("--tone").trim();
  if (tone) root.dataset.tone = tone;
  else delete root.dataset.tone;

  if (!num || !name || name.textContent === chapter.dataset.chapter) return;
  gsap.to([num, name], {
    yPercent: -100,
    opacity: 0,
    duration: 0.2,
    ease: "power2.in",
    onComplete: () => {
      num.textContent = chapter.dataset.num ?? "";
      name.textContent = chapter.dataset.chapter ?? "";
      gsap.fromTo([num, name], { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: "expo.out", stagger: 0.04 });
    },
  });
}

ready.then(() => {
  if (now && num && name && chapters.length) {
    num.textContent = chapters[0].dataset.num ?? "";
    name.textContent = chapters[0].dataset.chapter ?? "";
    now.hidden = false;
    for (const chapter of chapters) {
      ScrollTrigger.create({
        trigger: chapter,
        start: "top 50%",
        end: "bottom 50%",
        onToggle: (self) => self.isActive && setChapter(chapter),
      });
    }
  }
  gsap.to(".site-progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
});
