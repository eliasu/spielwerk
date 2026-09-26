// Spielwerk v4 – Hauptskript (normales Skript, läuft auch per file://)
// GSAP + ScrollTrigger + SplitText für Animationen, Lenis für weiches Scrollen.
// Alle Projekte bekommen dieselben Animationen – nur das Layout wechselt (per CSS).

(function () {
  const { gsap, ScrollTrigger, SplitText, Lenis } = window;
  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;

  let lenis = null;
  let currentExhibit = null;

  const chapters = $$('[data-chapter]');
  const chapterName = (sec) => sec.dataset.name || $('.project__title', sec)?.textContent.trim() || '';
  const pad = (n) => String(n).padStart(2, '0');

  /* ---------------------------------------------------------
     Kapitelnummern: fortlaufend, damit neue Projekte einfach dazukommen
     --------------------------------------------------------- */
  function initNumbers() {
    chapters.forEach((sec, i) => {
      sec.dataset.num = pad(i);
      $$('.js-num', sec).forEach((el) => (el.textContent = pad(i)));
    });
  }

  /* ---------------------------------------------------------
     Medien: data-src an .media setzen → Video oder Bild.
     Ohne data-src wird ein gestalteter Platzhalter gezeigt.
     --------------------------------------------------------- */
  function initMedia() {
    const videoObserver = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) e.target.play().catch(() => {});
        else e.target.pause();
      }
    }, { rootMargin: '200px' });

    for (const el of $$('.media')) {
      const src = (el.dataset.src || '').trim();
      if (/\.(mp4|webm|mov)(\?.*)?$/i.test(src)) {
        const v = document.createElement('video');
        Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none' });
        v.setAttribute('muted', '');
        v.setAttribute('playsinline', '');
        if (el.dataset.poster) v.poster = el.dataset.poster;
        v.src = src;
        el.appendChild(v);
        videoObserver.observe(v);
      } else if (src) {
        const img = document.createElement('img');
        img.src = src;
        img.alt = el.dataset.alt || '';
        img.loading = 'lazy';
        img.decoding = 'async';
        el.appendChild(img);
      } else {
        const ph = document.createElement('div');
        ph.className = 'ph';
        ph.innerHTML = '<span class="ph__tag">Platzhalter</span><span class="ph__label"></span>';
        ph.querySelector('.ph__label').textContent = el.dataset.label || 'Bild / Video';
        ph.style.animationDelay = `${-Math.random() * 14}s`;
        el.appendChild(ph);
      }
    }
  }

  /* ---------------------------------------------------------
     Anfrage-Auswahl: aus allen Abschnitten mit data-exhibit erzeugt
     --------------------------------------------------------- */
  function initExhibitChips() {
    const set = $('.form__exhibits');
    if (!set) return;
    for (const sec of $$('[data-chapter][data-exhibit]')) {
      const label = document.createElement('label');
      label.className = 'chip';
      label.innerHTML = '<input type="checkbox" name="exponate"><span class="chip__led"></span><span class="chip__name"></span>';
      label.querySelector('input').value = sec.dataset.exhibit;
      label.querySelector('.chip__name').textContent = chapterName(sec);
      set.appendChild(label);
    }
  }

  function preselect(exhibit) {
    if (!exhibit) return;
    const box = $$('.form input[name="exponate"]').find((b) => b.value === exhibit);
    if (box) box.checked = true;
  }

  /* ---------------------------------------------------------
     Hell / Dunkel (Startwert setzt das Inline-Skript im <head>)
     --------------------------------------------------------- */
  function initMode() {
    const btn = $('.mode-toggle');
    const label = $('.mode-toggle__label');
    const meta = $('meta[name="theme-color"]');

    const render = () => {
      const dark = root.dataset.mode === 'dark';
      btn.setAttribute('aria-pressed', String(dark));
      btn.setAttribute('aria-label', dark ? 'Helles Design einschalten' : 'Dunkles Design einschalten');
      label.textContent = dark ? 'Dunkel' : 'Hell';
      meta.content = dark ? '#2E251E' : '#EEE7DA';
    };
    render();
    btn.addEventListener('click', () => {
      root.dataset.mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('spielwerk-mode', root.dataset.mode); } catch { /* Speicher gesperrt */ }
      render();
    });
  }

  /* ---------------------------------------------------------
     Weiches Scrollen + Anker
     --------------------------------------------------------- */
  function initScroll() {
    if (!reduced && Lenis) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    }
  }

  function initAnchors() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      const target = id === '#top' ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      if (a.classList.contains('js-request')) preselect(a.dataset.exhibit || currentExhibit);
      if (lenis) lenis.scrollTo(target, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else if (target === 0) window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     Kapitel-Anzeige im Header + Farbwelt je Abschnitt
     (--section-theme kommt aus dem CSS, z. B. je Projekt-Position)
     --------------------------------------------------------- */
  function initChapters() {
    const num = $('.header__num');
    const name = $('.header__name');

    const setChapter = (sec) => {
      currentExhibit = sec.dataset.exhibit || null;
      root.dataset.theme = getComputedStyle(sec).getPropertyValue('--section-theme').trim();
      const label = chapterName(sec);
      if (name.textContent === label) return;
      gsap.to([num, name], {
        yPercent: -100, opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: () => {
          num.textContent = sec.dataset.num;
          name.textContent = label;
          gsap.fromTo([num, name], { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'expo.out', stagger: 0.04 });
        },
      });
    };

    for (const sec of chapters) {
      ScrollTrigger.create({
        trigger: sec, start: 'top 50%', end: 'bottom 50%',
        onToggle: (self) => self.isActive && setChapter(sec),
      });
    }

    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
  }

  /* ---------------------------------------------------------
     Allgemeine Reveals
     --------------------------------------------------------- */
  function initReveals() {
    for (const el of $$('[data-split]')) {
      if (!SplitText) continue;
      const split = SplitText.create(el, { type: 'words,chars', mask: 'words', wordsClass: 'sw', charsClass: 'sc' });
      gsap.from(split.chars, {
        yPercent: 115, rotate: 6, duration: 1.2, ease: 'expo.out', stagger: 0.022,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    }
    for (const el of $$('[data-reveal]')) {
      gsap.from(el, {
        y: 48, opacity: 0, duration: 1.2, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    }
  }

  /* ---------------------------------------------------------
     Intro
     --------------------------------------------------------- */
  function initIntro() {
    const words = $$('.intro__word');
    const chars = SplitText ? words.flatMap((w) => SplitText.create(w, { type: 'chars', mask: 'chars', charsClass: 'sc' }).chars) : words;

    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from(chars, { yPercent: 105, duration: 1.4, stagger: 0.045 }, 0.1)
      .from('.intro__cards', { y: () => window.innerHeight * 0.7, rotate: 4, duration: 1.6 }, 0.35)
      .from('.intro__foot > *', { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.9)
      .from('.header__blend, .header__actions', { y: -30, opacity: 0, duration: 1 }, 0.9);

    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      // Das Intro bleibt stehen, die Projekte schieben sich darüber.
      // Währenddessen fächern die Karten auf und der Titel geht auseinander.
      gsap.timeline({
        scrollTrigger: { trigger: '.intro', start: 'top top', end: 'bottom top', scrub: 0.6, pin: true, pinSpacing: false },
      })
        .to('.intro__word--l', { xPercent: -45, ease: 'none' }, 0)
        .to('.intro__word--r', { xPercent: 45, ease: 'none' }, 0)
        .to('.intro__card--l', { x: () => -window.innerWidth * 0.2, y: () => -window.innerHeight * 0.08, rotate: -16, ease: 'none' }, 0)
        .to('.intro__card--r', { x: () => window.innerWidth * 0.2, y: () => -window.innerHeight * 0.08, rotate: 16, ease: 'none' }, 0)
        .to('.intro__card--main', { y: () => -window.innerHeight * 0.14, scale: 1.12, ease: 'none' }, 0)
        .to('.intro__foot', { opacity: 0, y: 30, ease: 'none', duration: 0.3 }, 0)
        .to('.intro__stage', { scale: 0.9, opacity: 0.35, ease: 'power1.in' }, 0);
    });
  }

  /* ---------------------------------------------------------
     Statements: Wort für Wort aufhellen (in jedem Projekt)
     --------------------------------------------------------- */
  function initStatements() {
    // Statements mit --pin: 1 (im CSS je Layout-Variante) bleiben stehen, bis das letzte Medium
    // des Projekts an ihnen vorbeigezogen ist. Bewusst per ScrollTrigger statt position: sticky –
    // sticky würde bis zum Ende des ganzen Projekt-Grids kleben (über Text und Eckdaten).
    gsap.matchMedia().add('(min-width: 901px)', () => {
      for (const el of $$('.project__statement')) {
        if (getComputedStyle(el).getPropertyValue('--pin').trim() !== '1') continue;
        const project = el.closest('.project');
        const last = $$('.media', project).reduce((a, b) => (b.getBoundingClientRect().bottom > a.getBoundingClientRect().bottom ? b : a));
        const top = () => window.innerHeight * 0.22;
        ScrollTrigger.create({
          trigger: el, start: () => `top ${top()}px`,
          endTrigger: last, end: () => `bottom ${top() + el.offsetHeight}px`,
          pin: true, pinSpacing: false, invalidateOnRefresh: true,
        });
      }
    });

    if (!SplitText) return;
    for (const el of $$('[data-words]')) {
      const split = SplitText.create(el, { type: 'words' });
      gsap.fromTo(split.words, { opacity: 0.12 }, {
        opacity: 1, ease: 'none', stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
      });
    }
  }

  /* ---------------------------------------------------------
     Überschriften: überall dieselbe Einblendung
     --------------------------------------------------------- */
  function initHeadlines() {
    for (const h of $$('.project__title, .werk__title, .team__title, .refs__title, .anfrage__title')) {
      gsap.fromTo(h, { clipPath: 'inset(0% 0% 100% 0%)', y: 60 }, {
        clipPath: 'inset(0% 0% -20% 0%)', y: 0, duration: 1.3, ease: 'expo.out',
        scrollTrigger: { trigger: h, start: 'top 85%', once: true },
      });
    }
  }

  /* ---------------------------------------------------------
     Projekte: überall dieselbe Bewegungssprache
     --------------------------------------------------------- */
  function initProjects() {
    for (const project of $$('.project')) {
      gsap.timeline({ scrollTrigger: { trigger: $('.project__head', project), start: 'top 82%', once: true } })
        .from($('.kicker', project), { y: 20, opacity: 0, duration: 0.8, ease: 'expo.out' }, 0)
        .from($('.project__lead', project), { y: 30, opacity: 0, duration: 1, ease: 'expo.out' }, 0.35);

      gsap.from($('.project__body', project), {
        y: 40, opacity: 0, duration: 1.1, ease: 'expo.out',
        scrollTrigger: { trigger: $('.project__body', project), start: 'top 88%', once: true },
      });

      for (const m of $$('.media', project)) {
        gsap.fromTo(m, { clipPath: 'inset(100% 0% 0% 0%)' }, {
          clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut',
          scrollTrigger: { trigger: m, start: 'top 90%', once: true },
        });
        const inner = $$('video, img', m);
        if (!reduced && inner.length) {
          gsap.fromTo(inner, { yPercent: -5 }, {
            yPercent: 5, ease: 'none',
            scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        }
      }

      gsap.from($$('.project__foot > *', project), {
        y: 40, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: $('.project__foot', project), start: 'top 88%', once: true },
      });
    }
  }

  /* ---------------------------------------------------------
     Werkstatt: Collage mit Parallax
     --------------------------------------------------------- */
  function initWerkstatt() {
    const mm = gsap.matchMedia();
    for (const el of $$('.collage__i')) {
      const rot = Number(el.dataset.rot || 0);
      const speed = Number(el.dataset.speed || 1);
      gsap.set(el, { rotate: rot });
      gsap.from(el, {
        y: 120, rotate: rot * 3, opacity: 0, duration: 1.4, ease: 'expo.out',
        scrollTrigger: { trigger: el, start: 'top 95%', once: true },
      });
      mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to(el, {
          yPercent: -speed * 35, ease: 'none',
          scrollTrigger: { trigger: '.collage', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    }
    for (const person of $$('.person')) {
      gsap.fromTo($('.media', person), { clipPath: 'inset(100% 0% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut',
        scrollTrigger: { trigger: person, start: 'top 88%', once: true },
      });
      gsap.from($$('.person__name, .person__role, .person__text', person), {
        y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.08, delay: 0.4,
        scrollTrigger: { trigger: person, start: 'top 88%', once: true },
      });
    }
  }

  function initRefs() {
    gsap.from('.ref', {
      y: 60, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.06,
      scrollTrigger: { trigger: '.refs__list', start: 'top 82%', once: true },
    });
  }

  /* ---------------------------------------------------------
     Anfrage-Formular
     INTEGRATION: In submit den Versand an das eigene System anschließen.
     --------------------------------------------------------- */
  function initForm() {
    const form = $('.form');
    if (!form) return;
    const error = $('.form__error', form);
    const success = $('.form-success');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.classList.add('was-validated');
      if (!form.checkValidity()) {
        error.hidden = false;
        form.querySelector(':invalid')?.focus();
        return;
      }
      error.hidden = true;

      const fd = new FormData(form);
      const data = Object.fromEntries(fd);
      data.exponate = fd.getAll('exponate');
      // TODO Integration: z. B. fetch('/api/anfrage', { method: 'POST', body: JSON.stringify(data) })
      console.info('Anfrage (Prototyp, nicht versendet):', data);

      const show = () => { form.hidden = true; success.hidden = false; };
      if (!gsap || reduced) return show();
      gsap.to(form, {
        opacity: 0, y: -20, duration: 0.4, ease: 'power2.in', onComplete: () => {
          show();
          gsap.from(success.children, { y: 40, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.1 });
        },
      });
    });
  }

  /* ---------------------------------------------------------
     Cursor (nur Maus)
     --------------------------------------------------------- */
  function initCursor() {
    const cur = $('.cursor');
    const label = $('.cursor__label');
    root.classList.add('has-cursor');
    const xTo = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' });

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      cur.classList.add('is-visible');
      xTo(e.clientX); yTo(e.clientY);
    });
    document.addEventListener('pointerleave', () => cur.classList.remove('is-visible'));
    document.addEventListener('pointerover', (e) => {
      const media = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, label, select, input, textarea');
      cur.classList.toggle('is-media', !!media && !link);
      cur.classList.toggle('is-link', !!link);
      label.textContent = media && !link ? media.dataset.cursor : '';
    });
  }

  /* ---------------------------------------------------------
     Start
     --------------------------------------------------------- */
  root.classList.add('js');
  $$('.year').forEach((y) => (y.textContent = new Date().getFullYear()));
  initNumbers();
  initMedia();
  initExhibitChips();
  initMode();
  initForm();
  initAnchors();

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger, ...(SplitText ? [SplitText] : []));
    initScroll();
    const start = () => {
      // Reihenfolge = Reihenfolge im Dokument (wichtig für gepinnte Abschnitte)
      initIntro();
      initProjects();
      initStatements();
      initHeadlines();
      initWerkstatt();
      initRefs();
      initReveals();
      initChapters();
      if (finePointer && !reduced) initCursor();
      ScrollTrigger.refresh();
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(start);
  }
})();
