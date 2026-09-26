# Spielwerk – One-Pager v4

Öffnen: `index.html` per Doppelklick. Es gibt keine ES-Module, daher läuft die Seite auch über `file://`.

## Aufbau

1. **Intro.** Bleibt stehen, die Projekte schieben sich als Fläche darüber.
2. **Projekte (`.projects > .project`).** Alle Exponate, auch beide Technomaschinen, haben **exakt dasselbe Markup**. Das eignet sich als CMS-Vorlage.
3. **Werkstatt mit Team (2–4 Personen), Referenzen, Anfrage, Footer**

## Projekte pflegen (CMS)

Ein Projekt besteht aus diesen Feldern:

| Feld | Wo im Markup |
|---|---|
| Slug | `id` und `data-exhibit` am `<article>`, `data-exhibit` am Anfrage-Link |
| Titel | `.project__title` |
| Lead (ein Satz) | `.project__lead` |
| Statement (2–3 kurze Sätze, hellt sich beim Scrollen Wort für Wort auf) | `.project__statement` |
| Text | `.project__body` |
| Video hochkant | `.m-video` → `data-src` (+ `data-poster`) |
| Bild A, B, C | `.m-a`, `.m-b`, `.m-c` → `data-src` (+ `data-alt`) |
| Eckdaten | `.facts` |

- **Layout:** kommt nur aus der Position (`style.css`, Abschnitt „Projekte“). Es gibt 6 Varianten über `:nth-child(6n+k)`, ab dem 7. Projekt wiederholen sie sich. Das Seitenverhältnis der Bilder gibt die Variante vor, Hochkant-Video bleibt immer 9:16.
- **Abschnitts-Ton (Standard / `alt` / `tint`):** ebenfalls pro Position über `--section-theme` im CSS. `alt` ist deutlich abgesetzt, `tint` leicht – jeweils innerhalb von Hell bzw. Dunkel. `main.js` liest das beim Scrollen aus und färbt die ganze Seite um.
- **Nummern** (`.js-num`, Header-Anzeige) werden fortlaufend von `main.js` gesetzt.
- **Anfrage-Auswahl** im Formular wird aus allen Abschnitten mit `data-exhibit` erzeugt. Ein neues Projekt erscheint dort also automatisch.

## Platzhalter

- Medien ohne `data-src` zeigen einen Platzhalter mit Beschreibung (`data-label`).
- Die Projekte 5–8 sind Dummys.

## Team

`.team__grid > .person` (Porträt, Name, Rolle, Text). Gedacht für 2–4 Personen: Das 2er-Raster füllt sich zeilenweise, jede zweite Person ist leicht versetzt.

## Überschriften

Alle Abschnitts- und Projektüberschriften teilen sich einen Stil (`.h-display` und die Titelklassen in `style.css`): gleiche Größe, Schnitt und Breite, keine Versalien, keine Kursive.

## Integration

- Formularversand: `initForm()` in `assets/js/main.js` (`TODO Integration`).
- Abhängigkeiten per CDN: GSAP 3.13 (ScrollTrigger, SplitText), Lenis 1.1, Google Fonts.
- **Dark Mode:** Button oben rechts, Standard folgt dem System, Wahl wird in `localStorage` gespeichert.
