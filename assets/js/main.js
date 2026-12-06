/* ==========================================================================
   luca.hindelang – gemeinsames Script
   - baut Header & Footer auf jeder Seite ein (nur an einer Stelle pflegen)
   - Mobile-Navigation, Scroll-Reveal, Code-Highlighting, Copy-Buttons
   - Live-Vorschauen (iframes) werden erst auf Klick geladen
   - E-Mail-Adresse wird erst im Browser zusammengesetzt (Spam-Schutz)
   ========================================================================== */

/* ---------- Konfiguration: hier zentral anpassen ---------- */
const SITE = {
  name: "luca.hindelang",
  mailUser: "contact",
  mailDomain: "lucahindelang.com",
  github: "https://github.com/lucahindelang",
  // Öffentliche LinkedIn-Profil-URL eintragen (z. B. "https://www.linkedin.com/in/dein-name/").
  // Leer lassen = Icon wird ausgeblendet.
  linkedin: "https://www.linkedin.com/in/luca-hindelang-01a694359/",
  // Lebenslauf als PDF. Entweder Drive-Link oder z. B. "assets/docs/cv.pdf" (relativ zum Root).
  cvPdf: "assets/docs/Lebenslauf_Luca_Hindelang_DE.pdf",
  cvPdfEn: "assets/docs/Resume_Luca_Hindelang_EN.pdf",
};

const ROOT = document.body.dataset.root || "";
const PAGE = document.body.dataset.page || "";

/* ---------- Sprache (DE unter /, EN unter /en/) ---------- */
const LANG = document.documentElement.lang === "en" ? "en" : "de";
const BASE = ROOT + (LANG === "en" ? "en/" : ""); // Basis für Seitenlinks der aktuellen Sprache
const T = {
  de: {
    home: "Startseite", skip: "Zum Inhalt springen", mainNav: "Hauptnavigation",
    menuOpen: "Menü öffnen", menuClose: "Menü schließen",
    switchLabel: "EN", switchTitle: "English version", switchLang: "en",
    tagline: "Mechatroniker · Automatisierung &amp; SCADA · Digital Engineering",
    legal: "Rechtliches", contact: "Kontakt", privacy: "Datenschutz", imprint: "Impressum",
    mail: "E-Mail", cv: "Lebenslauf (PDF)",
    copy: "Kopieren", copied: "Kopiert ✓", error: "Fehler",
    preview: "Live-Vorschau starten", loads: "Lädt", previewTitle: "Live-Vorschau",
  },
  en: {
    home: "Home page", skip: "Skip to content", mainNav: "Main navigation",
    menuOpen: "Open menu", menuClose: "Close menu",
    switchLabel: "DE", switchTitle: "Deutsche Version", switchLang: "de",
    tagline: "Mechatronics Technician · Automation &amp; SCADA · Digital Engineering",
    legal: "Legal", contact: "Contact", privacy: "Privacy Policy", imprint: "Legal Notice",
    mail: "Email", cv: "Resume (PDF)",
    copy: "Copy", copied: "Copied ✓", error: "Error",
    preview: "Start live preview", loads: "Loads", previewTitle: "Live preview",
  },
}[LANG];

// Gleiche Seite in der anderen Sprache (Website liegt im Domain-Root)
function altLangHref() {
  const p = location.pathname;
  const target = LANG === "en" ? p.replace(/^\/en(\/|$)/, "/") : "/en" + (p.startsWith("/") ? p : "/" + p);
  return target + location.hash;
}
const mail = () => `${SITE.mailUser}@${SITE.mailDomain}`;
const isExternal = (u) => /^https?:\/\//.test(u);
const resolve = (u) => (isExternal(u) || u.startsWith("/") ? u : ROOT + u);

// Logo "lh_" als Vektor (gleiche Form wie assets/img/favicon.svg)
const LOGO = '<svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="5.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 16H14V46M8.5 46H19.2M27.3 16V46M27.3 35.5c0-4.6 2.4-7.5 5.8-7.5s5.4 2.6 5.4 7V46"/></g><rect x="44" y="43.3" width="12.5" height="5.4" rx="1.2" fill="#e0358a"/></svg>';

const ICONS = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4V9.75Z"/></svg>',
  cv: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
};
window.SITE = SITE;
window.ICONS = ICONS;

/* ---------- Header ---------- */
function renderHeader() {
  const nav = [
    ["home", "Home", "index.html"],
    ["cv", "CV", "cv/index.html"],
    ["work", "Work", "work/index.html"],
  ];
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <div class="container">
      <a class="brand" href="${BASE}index.html" aria-label="${T.home}">
        <span class="brand-mark">${LOGO}</span>
        <span class="brand-name">luca<span>.</span>hindelang</span>
      </a>
      <button class="nav-toggle" aria-label="${T.menuOpen}" aria-expanded="false" aria-controls="main-nav">
        <span></span><span></span><span></span>
      </button>
      <nav class="nav" id="main-nav" aria-label="${T.mainNav}">
        ${nav.map(([id, label, href]) =>
          `<a href="${BASE}${href}"${PAGE === id ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
        ${PAGE !== "404" ? `<a class="lang-switch" href="${altLangHref()}" hreflang="${T.switchLang}" lang="${T.switchLang}" title="${T.switchTitle}" aria-label="${T.switchTitle}">${T.switchLabel}</a>` : ""}
      </nav>
    </div>`;
  document.body.prepend(header);

  const skip = document.createElement("a");
  skip.className = "skip-link";
  skip.href = "#main";
  skip.textContent = T.skip;
  document.body.prepend(skip);

  const toggle = header.querySelector(".nav-toggle");
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? T.menuClose : T.menuOpen);
  });
  header.querySelectorAll(".nav a").forEach((a) =>
    a.addEventListener("click", () => document.body.classList.remove("nav-open")));
}

/* ---------- Footer ---------- */
function socialLinks(cls = "icon-btn") {
  const items = [
    [`mailto:${mail()}`, T.mail, ICONS.mail],
    SITE.linkedin && [SITE.linkedin, "LinkedIn", ICONS.linkedin],
    [SITE.github, "GitHub", ICONS.github],
    SITE.cvPdf && [resolve(LANG === "en" ? SITE.cvPdfEn : SITE.cvPdf), T.cv, ICONS.cv],
  ].filter(Boolean);
  return items.map(([href, label, icon]) => {
    const ext = isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="${cls}" href="${href}" aria-label="${label}" title="${label}"${ext}>${icon}</a>`;
  }).join("");
}
window.socialLinks = socialLinks;

function renderFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <div class="footer-top">
        <div>
          <a class="brand" href="${BASE}index.html"><span class="brand-mark">${LOGO}</span><span class="brand-name">luca<span>.</span>hindelang</span></a>
          <p>${T.tagline}</p>
        </div>
        <nav class="footer-links" aria-label="${T.legal}">
          <a href="${BASE}contact/index.html">${T.contact}</a>
          <a href="${BASE}dataprivacy/index.html">${T.privacy}</a>
          <a href="${BASE}legalnotice/index.html">${T.imprint}</a>
        </nav>
      </div>
      <div class="footer-bottom">
        <span>© ${new Date().getFullYear()} Luca Hindelang</span>
        <span class="socials">${socialLinks("")}</span>
      </div>
    </div>`;
  footer.querySelectorAll(".socials svg").forEach((s) => { s.style.width = "18px"; s.style.height = "18px"; });
  document.body.append(footer);
}

/* ---------- E-Mail-Platzhalter füllen ---------- */
function fillMail() {
  document.querySelectorAll("[data-mail]").forEach((el) => {
    if (el.tagName === "A") el.href = `mailto:${mail()}`;
    const target = el.querySelector("[data-mail-text]") || (el.dataset.mail === "text" ? el : null);
    if (target) target.textContent = mail();
  });
  document.querySelectorAll("[data-socials]").forEach((el) => (el.innerHTML = socialLinks()));
  document.querySelectorAll("[data-cv-link]").forEach((el) => {
    const file = el.dataset.cvLink === "en" ? SITE.cvPdfEn : SITE.cvPdf;
    el.href = resolve(file);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  });
}

/* ---------- Scroll-Reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach((e, i) => { e.style.transitionDelay = `${(i % 4) * 60}ms`; io.observe(e); });
}

/* ---------- Minimaler C/C++ Highlighter ---------- */
function highlight(code) {
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const kw = /\b(template|typename|return|for|if|else|while|inline|const|void|auto|sizeof|class|struct|true|false)\b/;
  const ty = /\b(int|uint|float|double|char|bool|long|short|unsigned|uint8_t|uint16_t|uint32_t|int8_t|int16_t|int32_t|T)\b/;
  const re = /(\/\/.*$)|("(?:\\.|[^"])*"|'(?:\\.|[^'])*')|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|([\s\S])/gm;
  let out = "", m;
  while ((m = re.exec(code))) {
    if (m[1]) out += `<span class="c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="s">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="n">${m[3]}</span>`;
    else if (m[4]) {
      const w = m[4];
      if (kw.test(w)) out += `<span class="k">${w}</span>`;
      else if (ty.test(w)) out += `<span class="t">${w}</span>`;
      else if (/^\s*\(/.test(code.slice(re.lastIndex))) out += `<span class="f">${w}</span>`;
      else out += w;
    } else out += esc(m[5]);
  }
  return out;
}

function initCode() {
  document.querySelectorAll(".code").forEach((block) => {
    const pre = block.querySelector("pre");
    const raw = pre.textContent.replace(/^\n/, "").replace(/\s+$/, "");
    if (block.dataset.lang !== "text") pre.innerHTML = highlight(raw);
    const bar = document.createElement("div");
    bar.className = "code-bar";
    bar.innerHTML = `<span>${block.dataset.lang || "cpp"}</span><button class="copy-btn" type="button">${T.copy}</button>`;
    block.prepend(bar);
    const btn = bar.querySelector("button");
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(raw);
        btn.textContent = T.copied; btn.classList.add("done");
      } catch { btn.textContent = T.error; }
      setTimeout(() => { btn.textContent = T.copy; btn.classList.remove("done"); }, 1600);
    });
  });
}

/* ---------- Live-Vorschau erst auf Klick laden ---------- */
function initPreviews() {
  document.querySelectorAll("[data-preview]").forEach((body) => {
    const src = body.dataset.preview;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "load-preview";
    const url = new URL(src, location.href);
    const label = url.origin === location.origin ? url.pathname.replace(/\/$/, "") : url.host;
    btn.innerHTML = `<span class="play">${ICONS.play}</span><span>${T.preview}</span>
      <small>${T.loads} ${label}</small>`;
    btn.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = url.href;
      f.title = body.dataset.title || T.previewTitle;
      f.loading = "lazy";
      f.setAttribute("allow", "fullscreen");
      body.replaceChildren(f);
    });
    body.append(btn);
  });
}

/* ---------- Inhaltsverzeichnis: aktiven Abschnitt markieren ---------- */
function initToc() {
  const links = [...document.querySelectorAll(".toc a[href^='#']")];
  if (!links.length) return;
  const targets = links.map((a) => [a, document.getElementById(a.getAttribute("href").slice(1))]).filter(([, el]) => el);
  let ticking = false;
  const update = () => {
    const line = Math.max(window.innerHeight * 0.3, 160);
    let current = targets[0];
    targets.forEach((t) => { if (t[1].getBoundingClientRect().top <= line) current = t; });
    links.forEach((l) => l.classList.toggle("active", l === current[0]));
    // Mobile Leiste: aktiven Eintrag horizontal ins Bild holen
    const toc = current[0].parentElement;
    if (toc.scrollWidth > toc.clientWidth) {
      const a = current[0];
      const left = a.offsetLeft - (toc.clientWidth - a.offsetWidth) / 2;
      toc.scrollTo({ left, behavior: "smooth" });
    }
    ticking = false;
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Portrait-Fallback ---------- */
function initPortrait() {
  document.querySelectorAll(".portrait-frame img").forEach((img) => {
    const fail = () => {
      img.replaceWith(Object.assign(document.createElement("span"), {
        className: "portrait-fallback", innerHTML: LOGO,
      }));
    };
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail);
  });
}

/* ---------- Smooth Scrolling ----------
   - Mausrad: weiches Nachgleiten (Lerp), nur bei Maus/Trackpad am Desktop
   - Anker-Links: sanfte Fahrt mit Easing, Versatz für den Sticky-Header
   - Touch-Geräte & "Bewegung reduzieren" behalten natives Scrollen
   - Scrollbare Elemente (Code-Blöcke, iframes) scrollen weiterhin normal
*/
const SMOOTH = {
  ease: 0.1,        // 0.05 = sehr weich/träge, 0.2 = direkt
  wheelFactor: 1,   // Scrollweg pro Mausrad-Raste
  anchorMs: 900,    // Dauer für Sprünge zu Ankern
  // true = bei der System-Einstellung "Bewegung reduzieren" (Windows: Animationseffekte aus)
  //        natives Scrollen verwenden. false = Smooth-Scrolling trotzdem aktiv.
  respectReducedMotion: false,
};

function initSmoothScroll() {
  const reduce = SMOOTH.respectReducedMotion && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const root = document.documentElement;
  const maxScroll = () => root.scrollHeight - window.innerHeight;
  const clamp = (v) => Math.max(0, Math.min(v, maxScroll()));
  const navOffset = () => {
    let h = (document.querySelector(".site-header")?.offsetHeight || 0) + 16;
    const toc = document.querySelector(".toc");
    if (toc && getComputedStyle(toc).position === "sticky" && getComputedStyle(toc).display === "flex") h += toc.offsetHeight;
    return h;
  };

  let current = window.scrollY;
  let target = current;
  let rafId = null;
  let selfScroll = false;   // unterscheidet eigene von nativen Scroll-Events
  let tween = null;         // laufende Anker-Animation

  // eigenes Smooth-Scrolling ersetzt das CSS-Verhalten
  root.style.scrollBehavior = "auto";

  const setScroll = (y) => {
    if (Math.abs(y - window.scrollY) < 0.5) return;   // keine Bewegung → kein Scroll-Event
    selfScroll = true;
    window.scrollTo(0, y);
  };

  const loop = () => {
    current += (target - current) * SMOOTH.ease;
    if (Math.abs(target - current) < 0.5) current = target;
    setScroll(current);
    rafId = current === target ? null : requestAnimationFrame(loop);
  };
  const start = () => { if (!rafId) rafId = requestAnimationFrame(loop); };

  // Kann ein Element unter dem Mauszeiger selbst in diese Richtung scrollen?
  const canScrollInside = (el, dy) => {
    for (; el && el !== document.body && el !== root; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (!/(auto|scroll)/.test(s.overflowY) || el.scrollHeight <= el.clientHeight) continue;
      if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
    }
    return false;
  };

  if (!reduce && finePointer) {
    window.addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;                // Zoom
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;        // horizontales Scrollen
      if (document.body.classList.contains("nav-open")) return;
      if (canScrollInside(e.target, e.deltaY)) return;
      e.preventDefault();
      tween = null;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1;
      if (!rafId) current = window.scrollY;
      target = clamp(target + e.deltaY * unit * SMOOTH.wheelFactor);
      start();
    }, { passive: false });
  }

  // Native Scrolls (Scrollbar ziehen, Tastatur, Touch) übernehmen
  window.addEventListener("scroll", () => {
    if (selfScroll) { selfScroll = false; return; }
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    tween = null;
    current = target = window.scrollY;
  }, { passive: true });

  window.addEventListener("resize", () => { target = clamp(target); });

  // Anker-Animation mit Easing
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const scrollToY = (y) => {
    y = clamp(y);
    if (reduce) { setScroll(y); current = target = y; return; }
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    const from = window.scrollY, dist = y - from, t0 = performance.now();
    const dur = Math.min(SMOOTH.anchorMs, 350 + Math.abs(dist) * 0.35);
    const me = (tween = {});
    const step = (now) => {
      if (tween !== me) return;
      const p = Math.min(1, (now - t0) / dur);
      current = target = from + dist * easeInOut(p);
      setScroll(current);
      if (p < 1) requestAnimationFrame(step); else tween = null;
    };
    requestAnimationFrame(step);
  };
  window.smoothScrollTo = scrollToY;

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href*="#"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || url.origin !== location.origin) return;
    const id = decodeURIComponent(url.hash.slice(1));
    const el = id === "main" ? document.getElementById("main") : id && document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    scrollToY(el.getBoundingClientRect().top + window.scrollY - navOffset());
    history.pushState(null, "", url.hash);
    if (id === "main") el.setAttribute("tabindex", "-1"), el.focus({ preventScroll: true });
  });

  // Beim Laden mit #anker sauber unter dem Header positionieren
  if (location.hash) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) requestAnimationFrame(() => scrollToY(el.getBoundingClientRect().top + window.scrollY - navOffset()));
  }
}

/* ---------- Scroll-Fortschritt ---------- */
function initProgress() {
  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.append(bar);
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  };
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}

renderHeader();
renderFooter();
initSmoothScroll();
initProgress();
fillMail();
initPortrait();
initCode();
initPreviews();
initToc();
initReveal();
