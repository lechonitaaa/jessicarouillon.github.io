// Small, dependency-free script: EN/FR switch, typing line in the hero, reveal on scroll.
// The page is fully readable without it (English text lives in the HTML).

(() => {
  "use strict";

  const STRINGS = {
    en: {
      "meta.title": "Jessica Rouillon — Fullstack developer",
      "meta.desc": "Jessica Rouillon: fullstack developer in renewable energy. Apps, projects and contact.",
      skip: "Skip to content",
      "aria.brand": "Jessica Rouillon, back to top",
      "aria.nav": "Main",
      "aria.lang": "Language",
      "nav.apps": "Apps",
      "nav.projects": "Projects",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.lede": "I build software for renewable energy, and the occasional app for fun.",
      "apps.note": "Things you can open and use.",
      "tile.app": "App",
      "karaoke.desc": "Queue songs, pick the YouTube video, and play it full screen on the TV. Built for a karaoke night.",
      "karaoke.tag1": "Queue",
      "karaoke.tag2": "TV mode",
      "metronome.desc": "A metronome that follows your song's tempo changes, bar by bar. Built for band rehearsals.",
      "metronome.tag1": "Tempo changes",
      "mangezmoi.desc": "A shared grocery list, recipes that scale to the number of guests, and dinners or trips with a shopping list and who owes whom.",
      "mangezmoi.tag1": "Groceries",
      "mangezmoi.tag2": "Recipes",
      "mangezmoi.tag3": "Dinners & trips",
      "strip.sr": "Tools I work with:",
      "projects.note": "Things to read about and look under the hood.",
      "p1.desc": "A karaoke queue with a TV screen, YouTube search, and an Excel export of the night.",
      "p2.title": "This website",
      "p2.desc": "Hand-written, with no framework and no ad tracking. Hosted on GitHub Pages.",
      "p4.desc": "A Wolfenstein-style 3D game in C, built on raycasting: textured walls, minimap, doors and collisions. Made at 42 with a teammate.",
      "p3.title": "More on the way",
      "about.text":
        "I work as a <mark>fullstack developer</mark> in the <mark>renewable energy</mark> sector. I trained at <mark>42</mark>, I climb, I sing (hence the karaoke), and I take food seriously.",
      "facts.role": "Role",
      "facts.roleV": "Fullstack developer",
      "facts.sector": "Sector",
      "facts.sectorV": "Renewable energy",
      "facts.school": "School",
      "facts.off": "Off-screen",
      "facts.offV": "Climbing · Singing · Food",
      "contact.lead": "Let's talk.",
      "footer.built": "Written by hand. No cookies, just an anonymous visit counter.",
      typing: ["fullstack developer", "renewable energy", "karaoke host"],
    },
    fr: {
      "meta.title": "Jessica Rouillon — Développement fullstack",
      "meta.desc": "Jessica Rouillon : développement fullstack dans les énergies renouvelables. Applis, projets et contact.",
      skip: "Aller au contenu",
      "aria.brand": "Jessica Rouillon, retour en haut",
      "aria.nav": "Principale",
      "aria.lang": "Langue",
      "nav.apps": "Applis",
      "nav.projects": "Projets",
      "nav.about": "À propos",
      "nav.contact": "Contact",
      "hero.lede": "Je construis des logiciels pour les énergies renouvelables, et de temps en temps une appli pour le plaisir.",
      "apps.note": "Des outils à ouvrir et à utiliser.",
      "tile.app": "Appli",
      "karaoke.desc": "Mettez des chansons en file, choisissez la vidéo YouTube et lancez-la en plein écran sur la télé. Conçu pour une soirée karaoké.",
      "karaoke.tag1": "File d'attente",
      "karaoke.tag2": "Mode TV",
      "metronome.desc": "Un métronome qui suit les changements de tempo de vos morceaux, mesure par mesure. Conçu pour les répétitions de groupe.",
      "metronome.tag1": "Changements de tempo",
      "mangezmoi.desc": "Une liste de courses partagée, des recettes ajustées au nombre d'invités, et des dîners ou voyages avec liste de courses et qui doit combien à qui.",
      "mangezmoi.tag1": "Courses",
      "mangezmoi.tag2": "Recettes",
      "mangezmoi.tag3": "Dîners & voyages",
      "strip.sr": "Outils avec lesquels je travaille :",
      "projects.note": "Des projets à lire, pour regarder sous le capot.",
      "p1.desc": "Une file de karaoké avec écran TV, recherche YouTube et export Excel de la soirée.",
      "p2.title": "Ce site",
      "p2.desc": "Écrit à la main, sans framework et sans traceur publicitaire. Hébergé sur GitHub Pages.",
      "p4.desc": "Un jeu 3D à la Wolfenstein en C, basé sur le raycasting : murs texturés, minimap, portes et collisions. Réalisé à 42 en binôme.",
      "p3.title": "D'autres arrivent",
      "about.text":
        "Je travaille dans le <mark>développement fullstack</mark>, dans le secteur des <mark>énergies renouvelables</mark>. J'ai fait mes classes à <mark>42</mark>, je grimpe, je chante (d'où le karaoké) et je prends la cuisine très au sérieux.",
      "facts.role": "Rôle",
      "facts.roleV": "Développement fullstack",
      "facts.sector": "Secteur",
      "facts.sectorV": "Énergies renouvelables",
      "facts.school": "École",
      "facts.off": "Hors écran",
      "facts.offV": "Escalade · Chant · Cuisine",
      "contact.lead": "Parlons-en.",
      "footer.built": "Écrit à la main. Pas de cookies, juste un compteur de visites anonyme.",
      typing: ["développement fullstack", "énergies renouvelables", "animation karaoké"],
    },
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector) => document.querySelector(selector);

  // ---------- language ----------

  function initialLang() {
    try {
      const saved = localStorage.getItem("lang");
      if (saved === "en" || saved === "fr") return saved;
    } catch {
      // Storage can be blocked; fall back to the browser language.
    }
    return (navigator.language ?? "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  let lang = initialLang();

  function t(key) {
    return STRINGS[lang][key] ?? STRINGS.en[key] ?? key;
  }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = t("meta.title");
    $('meta[name="description"]')?.setAttribute("content", t("meta.desc"));

    for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t(el.dataset.i18n);
    // Trusted constants from STRINGS above (never user input).
    for (const el of document.querySelectorAll("[data-i18n-html]")) el.innerHTML = t(el.dataset.i18nHtml);
    for (const el of document.querySelectorAll("[data-i18n-aria]")) el.setAttribute("aria-label", t(el.dataset.i18nAria));
    for (const button of document.querySelectorAll(".lang button")) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
    startTyping();
  }

  for (const button of document.querySelectorAll(".lang button")) {
    button.addEventListener("click", () => {
      lang = button.dataset.lang;
      try {
        localStorage.setItem("lang", lang);
      } catch {
        // Not persisted; the choice still applies to this visit.
      }
      applyLanguage();
    });
  }

  // ---------- typing line in the hero ----------

  let typingTimer = 0;

  function startTyping() {
    clearTimeout(typingTimer);
    const target = $("#typed");
    if (target === null) return;
    const phrases = t("typing");
    if (reduceMotion) {
      target.textContent = phrases[0];
      return;
    }
    let phrase = 0;
    let chars = 0;
    let deleting = false;

    const step = () => {
      const text = phrases[phrase];
      chars += deleting ? -1 : 1;
      target.textContent = text.slice(0, chars);
      let delay = deleting ? 35 : 75;
      if (!deleting && chars === text.length) {
        deleting = true;
        delay = 1600;
      } else if (deleting && chars === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 350;
      }
      typingTimer = setTimeout(step, delay);
    };
    target.textContent = "";
    typingTimer = setTimeout(step, 600);
  }

  // ---------- reveal on scroll ----------

  const revealed = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    revealed.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 70}ms`;
      observer.observe(el);
    });
  } else {
    revealed.forEach((el) => el.classList.add("in"));
  }

  // ---------- start ----------

  $("#year").textContent = String(new Date().getFullYear());
  applyLanguage();
})();
