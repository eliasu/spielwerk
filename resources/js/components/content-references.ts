import { ready, revealHeading, revealUp } from "../motion";

for (const references of document.querySelectorAll<HTMLElement>(".content-references_wrap")) {
  ready.then(() => {
    revealHeading(references.querySelector(".heading"));
    revealUp([...references.querySelectorAll(".content-references_item")], references.querySelector(".content-references_list"), 60);
  });
}
