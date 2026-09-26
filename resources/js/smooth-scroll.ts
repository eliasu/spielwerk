import Lenis from "lenis";
import { gsap, ScrollTrigger, reduced } from "./motion";

let lenis: Lenis | null = null;

if (!reduced) {
  lenis = new Lenis({ lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Same-page links (anchors, and the logo on the page it points to) scroll instead of jumping.
document.addEventListener("click", (event) => {
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
  if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
  const target = link.hash ? document.querySelector<HTMLElement>(link.hash) : 0;
  if (target === null) return;
  event.preventDefault();
  if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else if (target === 0) window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  if (link.hash) history.replaceState(null, "", link.hash);
});
