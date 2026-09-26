# Website import

- **Source** — `import/` (single HTML file: `index.html`, `assets/css/style.css`,
  `assets/js/main.js`; notes in `import/README.md`). Runs from `file://`, no
  build. Libraries from CDN: GSAP 3.13 (ScrollTrigger, SplitText), Lenis 1.1,
  Google Fonts (Archivo variable, IBM Plex Mono). Reference frames (viewport per
  scroll step, 1440×900 and 375×812) were taken in the session scratchpad.
- **Live URL** — none known
- **Pages in scope** — `/` (one-pager: intro, 8 exhibits, Werkstatt + team,
  references, enquiry form, footer)
- **Out of scope** —
- **Tokens** —
  - Themes: light = paper #EEE7DA / ink #1D1510 (background-2 #E3D9C7);
    dark = night #2E251E / paper (background-2 #3A2F26); brand = orange
    #E4521B, button text #fff. Section tones alt/tint (light #C9B89B/#DDCFB8,
    dark #54463A/#3D3229) as `html[data-tone]` overrides in site.css, set per
    section by JS (asked: mapping confirmed).
  - Muted text: source 55/60/65 % → `--text-2` (60 %); 82 % body text → new
    themed `--text-3` (asked).
  - Contrast left as the source: white on orange 3.8:1, orange on paper 3.1:1
    (asked; noted in the report).
  - Type scale (asked, confirmed): display 44→150 (section/exhibit titles,
    lh .9, −.04em, 800, stretch 78 %); h2 = form success title + reference
    names; h3 = statement; h4 = link CTA / person name; h5 = project lead;
    h6 = intro sub + facts value; text-large = lead text; text-main 16→20;
    text-small = IBM Plex Mono labels, uppercase, +.04em. Wordmarks (intro,
    footer, vw-based) stay in component CSS.
  - Width: fluid scale ends at 1440px as Lumos does; `--max-width-main` 105rem
    (1680px, the source's `.wrap`). Titles cap at 150px (source reaches 210px
    at 2019px) (asked).
  - Weights/tracking: new `--primary-semibold` 600, `--primary-extrabold` 800,
    `--letter-spacing-tighter` −0.04em, `--letter-spacing-wide` 0.04em. Snapped:
    650→600, 750→800, lead −2 %→−3 %. 850/900/−4.5 % only in wordmark CSS (asked).
  - Section spacing snapped (vh → vw): section/exhibit top clamp(96,16vh,200)
    → `--section-space-large`; references/enquiry clamp(80,12vh,160) →
    `--section-space-medium`; exhibit foot top/bottom → `--section-space-small`
    / `--section-space-large` (asked).
  - `--site-gutter` 16→32 changed to 12→28 (source column gap); exhibit grid
    row gap clamp(28,4vw,64) snapped to `--space-8` 40→64 (asked).
  - `--radius-small` 8→6px (media), `--radius-main` 16→28px (projects sheet;
    source 20px on mobile) (asked).
  - Small snaps (within 2px): facts cell padding 18→16 (`--space-3`), person
    image gap 18→16, chip gap 10 = `--space-2`.
- **Breakpoints** — Lumos 30/48/64rem kept: source 900px → 64rem,
  700/600px → 48rem, 560px → 30rem. Between 900 and 1024px the rebuild stacks
  where the source is 12-column (asked).
- **Fonts** — Archivo (variable, roman only, wght 100–900, wdth 62–125) and
  IBM Plex Mono 400, both OFL, woff2 from Google Fonts (latin + latin-ext),
  self-hosted in `resources/fonts/`, `@font-face` in site.css. Inter removed
  (asked).
- **Content model** — (asked per candidate, confirmed as a whole)
  - Collection `projects` "Projekte" (user renamed it from "Exponate"):
    orderable, no route, anchors `/#slug`. Fields: title*, slug*,
    short_title (header chapter, form checkbox, cursor; falls back to title),
    year (kicker "Exponat · year"), lead*, statement*, body (Bard), video +
    poster, image_a/b/c, facts (grid: label, value, note). Layout variant
    (6, by position) and section tone come from position; not editable.
  - Collection `team` "Team": orderable; title (name)*, role, text, portrait.
  - Collection `references` "Referenzen": orderable; title (event)*, year,
    projects (entries → projects, several allowed; shown by short title).
  - Blueprint `home`: intro sub*, meta, intro_cards (grid, exactly 3: video,
    poster, cursor label; own uploads, not picked from projects: user's
    choice); Werkstatt heading, lead, collage (6 images); team eyebrow,
    heading, lead; references heading; enquiry heading, text.
  - Global `contact` "Kontakt": email, city, instagram. Global `seo`: source
    meta description.
  - Navigation `footer`: Instagram, Impressum, Datenschutz. `main` unused
    (header has only logo, mode toggle, "Anfragen").
  - Form `anfrage`: projects (checkboxes from the collection), date*, place*,
    occasion* (Festival, Party / Club, Firmenevent, Museum / Kultur, Privat,
    Anderes), guests (bis 100, 100–500, 500–2.000, über 2.000), name*,
    email*, message; honeypot; notification to `MAIL_ANFRAGE` (.env).
  - Pages: `impressum`, `datenschutz` (type `page`).
  - Empty media show the source's gradient placeholder labelled with the
    field name; the shot briefs are listed below (asked).

## Shot list (from the source's placeholder labels)

- Intro: left "Video hochkant · 5–8 s Loop · Lichtspielkiste"; main "… Leute
  mit Kopfhörern an der Technomaschine"; right "… Kaleidoskop in Aktion"
- Technomaschine V2: video "Leute mit Kopfhörern an der Technomaschine";
  A "Technomaschine V2, Totale"; B "Hände an Reglern, LEDs"; C "Tanzende mit
  Kopfhörern"
- Technomaschine V1: video "V1 im Einsatz"; A "Totale"; B "Detail"; C "auf
  einem Festival"
- Lichtspielkiste: video "Zwei Leute spielen gegeneinander"; A "im Dunkeln,
  Totale"; B "Detail Button"; C "Leute davor"
- Kaleidoskop: video "Jemand dreht, das Muster verändert sich"; A "Muster,
  Nahaufnahme"; B "Das Gerät von außen"; C "Hände an der Mechanik"
- Werkstatt collage: Lötkolben/Platine (hochkant); Werkbank mit offenem Radio
  (quer); Kabelsalat (quadratisch); Holzbau, Säge (hochkant); Innenleben:
  Kleinstrechner + Audio-Interface (quer); Knöpfe und LEDs vor dem Einbau
  (quadratisch)
- Team: "Elias an der Werkbank, ungestellt"; Person 2; Person 3 (4:5)
- **Blocks** — n/a (mode A)
- **Components** — (asked, all confirmed)
  - `site-header`: replaces `nav` in the layout; the source has no menu, just
    logo (mix-blend difference), chapter indicator, light/dark toggle,
    "Anfragen". `nav` stays unused.
  - `site-footer`: outline wordmark + row (claim, footer nav, ©); Lumos
    `footer` has no wordmark and a different row.
  - `form` (Lumos) kept; gains a default slot before the fields (Statamic
    port) where the template renders the project chips from the collection.
    Source look (underlined fields, chips) in `content-enquiry.css`.
  - `section-intro-main` (pinned full-height intro: styles act on the
    section), `section-project` (one project; 6 layout variants by position,
    tone, anchor), `media` (image/video or gradient placeholder; used in
    intro, projects, collage, team), `content-werkstatt` (heading + collage),
    `content-team`, `content-references`, `content-enquiry`. Cursor and
    progress bar live in the layout. No existing partial covers these layouts.
- **Behaviour** — all rebuilt (user's choice), GSAP 3.13 + Lenis 1.x via npm:
  - `resources/js/motion.ts`: shared GSAP setup, reveal helpers, `ready`
    (fonts) so pinned sections set up in document order.
  - `smooth-scroll.ts`: Lenis, same-page anchor scrolling.
  - `site-header.ts`: chapter numbers, header chapter indicator, section
    tone (`html[data-tone]` from each chapter's `--tone`), progress bar,
    light/dark toggle (`theme-dark` on `<html>`, `localStorage`
    `spielwerk-mode`; first paint by the inline script in the layout).
  - `section-intro-main.ts` (letter reveal, pinned fan-out), `section-project.ts`
    (reveals, parallax, pinned statement in layout 4, word-by-word
    statement), `content-werkstatt.ts` (collage entry + parallax),
    `content-team.ts`, `content-references.ts`, `content-enquiry.ts`
    (reveals; "… anfragen" preselects the project), `site-cursor.ts`.
  - Everything that moves is skipped under `prefers-reduced-motion`
    (the source still ran the reveals there).
  - Form: Lumos `form.ts` (background POST, native validation) instead of
    the source's custom check and message.
- **Redirects** — none (new site)
- **Decisions** —
  - One-pager stays: exhibits are sections with anchor ids on `/`
    (`/#technomaschine`); Impressum and Datenschutz are separate `page` entries.
  - Enquiry form: Statamic form with honeypot, submissions stored, email
    notification (address in `.env`, placeholder hallo@spielwerk.de until given).
  - Copy imported 1:1 including the `[bracketed]` placeholders; all 8 exhibits
    (incl. dummies 5–8) published, as in the source.
  - Built without asking (small, reversible; listed for review):
    - Instagram link lives only in the `footer` navigation, not in the
      `contact` global: a navigation cannot read a global.
    - h2 is 28→56, weight 600, between the two things mapped onto it
      (reference names 24→49/650, success title 36→63/750).
    - `--display-min` 44→40, so titles are 45px at 375px as in the source
      (the source's own minimum was 44 at 320).
    - Short title only where the source's `data-name` differed from the
      title (Dummy Sieben). The source's shorter cursor labels ("V1", "Dummy")
      are not kept; the cursor shows the short title.
    - Reference "Garbicz Festival" linked to Technomaschine V2 (its text
      mentions Garbicz; the source said just "Technomaschine").
    - Buttons are pill-shaped and semibold site-wide (`button.css`), as in
      the source.
    - The page (not only the body) clips horizontal overflow, as the source
      does; rotated collage photos otherwise widened the mobile viewport.
- **Still open** — first slice (header, footer, home) built with real
  content; waiting for the user's review before anything else. Real
  photos/videos, the `[bracketed]` placeholder copy, the Instagram URL, the
  enquiry recipient (`MAIL_ANFRAGE`) and a real mailer are the client's.
