import "./smooth-scroll.ts";
import "./components/dropdown.ts";
import "./components/footer.ts";
import "./components/form.ts";
import "./components/marquee.ts";
import "./components/modal.ts";
import "./components/nav.ts";
import "./components/range.ts";
import "./components/slider.ts";
import "./components/tabs.ts";
// Document order: pinned sections set up top to bottom
import "./components/section-intro-main.ts";
import "./components/section-project.ts";
import "./components/content-werkstatt.ts";
import "./components/content-team.ts";
import "./components/content-references.ts";
import "./components/content-enquiry.ts";
import "./components/site-header.ts";
import "./components/site-cursor.ts";
import { ScrollTrigger, ready } from "./motion.ts";

ready.then(() => ScrollTrigger.refresh());
