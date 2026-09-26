import { gsap, reduced } from "../motion";

const cursor = document.querySelector<HTMLElement>(".site-cursor_wrap");
const label = cursor?.querySelector<HTMLElement>(".site-cursor_label");

if (cursor && label && !reduced && matchMedia("(pointer: fine)").matches) {
  document.documentElement.classList.add("has-cursor");
  const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
  const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    cursor.classList.add("is-visible");
    xTo(event.clientX);
    yTo(event.clientY);
  });
  document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
  document.addEventListener("pointerover", (event) => {
    const target = event.target as Element;
    const media = target.closest<HTMLElement>("[data-cursor]");
    const link = target.closest("a, button, label, select, input, textarea");
    cursor.classList.toggle("is-media", !!media && !link);
    cursor.classList.toggle("is-link", !!link);
    label.textContent = media && !link ? (media.dataset.cursor ?? "") : "";
  });
}
