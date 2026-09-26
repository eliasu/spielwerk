import { ready, revealHeading, revealUp } from "../motion";

for (const enquiry of document.querySelectorAll<HTMLElement>(".content-enquiry_wrap")) {
  ready.then(() => {
    revealHeading(enquiry.querySelector(".heading"));
    revealUp([...enquiry.querySelectorAll(".content-enquiry_aside > *")], enquiry.querySelector(".content-enquiry_aside"));
  });

  // "… anfragen" links preselect their project; the header button, the project in view
  document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>(`a[href$="#${enquiry.id}"]`);
    if (!link) return;
    const project = link.dataset.project || document.documentElement.dataset.project;
    const box = [...enquiry.querySelectorAll<HTMLInputElement>('input[name="projects[]"]')].find((input) => input.value === project);
    if (box) box.checked = true;
  });
}
