/* ============================================================
   main.js — site behaviour
   ============================================================ */
(function () {
  "use strict";

  /* ---------- language ---------- */
  let lang = document.documentElement.lang;
  const t = obj => obj?.[lang] ?? obj?.ru ?? "";

  /* ---------- header / footer injection ---------- */
  const PAGES = [
    { href: "index.html",    ru: "Главная",   en: "Home" },
    { href: "projects.html", ru: "Проекты",   en: "Projects" },
    { href: "play.html",     ru: "Neural Slice", en: "Neural Slice" },
    { href: "about.html",    ru: "Обо мне",   en: "About" },
    { href: "contact.html",  ru: "Контакты",  en: "Contact" },
  ];
  const current = (location.pathname.split("/").pop() || "index.html") || "index.html";

  const ICON = {
    github:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.5v-1.7c-3.2.7-3.9-1.6-3.9-1.6-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5z"/></svg>',
    tg:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 3 2.5 10.5c-1 .4-1 1.6 0 1.9l4.9 1.5 1.9 5.9c.2.7 1.1.9 1.6.3l2.7-2.7 5 3.7c.6.4 1.4.1 1.6-.6L23.9 4.4C24.2 3.5 23 2.6 22 3zM9.6 14l8.3-5.2c.2-.1.4.2.2.4l-6.8 6.2c-.2.2-.4.5-.4.8l-.2 2.5-1.1-4.7z"/></svg>',
    mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3-8.6A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    drive:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="m7.7 3 8.6 0 4.3 7.5-4.3 7.5H7.7L3.4 10.5z" opacity=".4"/><path d="M8 3 2 13.5 5 19l6-10.5zm8 0H8l6 10.5h7.9zM5 19h12l-3-5H8z"/></svg>',
  };
  const LINKS = {
    github:"https://github.com/sergeychaliy2",
    tg:"https://t.me/russianew_s",
    mail:"mailto:sergeyviarovich@gmail.com",
    phone:"tel:+79062025578",
    tilda:"https://sergeyviarovich.tilda.ws",
    drive:"https://drive.google.com/drive/folders/1we5Rgr66OS8UHZUIFe4M9D8ugUueJ47v",
    press:"https://www.mediaoffice.abudhabi/en/education/rabdan-academy-integrates-virtual-reality-technologies-into-academic-programmes/"
  };

  const escapeLink = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M5 19 19 5M6 5h13v13"/></svg>';
  const switchIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 1 1 0 18Z" fill="currentColor"/></svg>';
  const labels = (ru, en) => '<span class="lang-ru">'+ru+'</span><span class="lang-en">'+en+'</span>';
  const catalog = createCatalog({ translate:t, icon:ICON, arrow:escapeLink, attachTilt });

  function changePreference(key, value) {
    preferences.set(key, value);
    const url = new URL(location.href);
    if (url.searchParams.has(key)) {
      url.searchParams.set(key, value);
      history.replaceState(null, "", url);
    }
    syncHeader();
  }

  function syncHeader() {
    const classic = document.documentElement.dataset.theme === "classic";
    const toggle = document.getElementById("theme-switch");
    const text = classic ? t({ru:"Новый вид", en:"Modern"}) : t({ru:"Классика", en:"Classic"});
    toggle.querySelector("span").textContent = text;
    toggle.title = toggle.ariaLabel = t({ru:"Переключить оформление",en:"Switch theme"}) + " · " + text;
    const burger = document.getElementById("nav-burger");
    burger.ariaLabel = t({ru:"Меню", en:"Menu"});
    for (const b of document.querySelectorAll(".lang-toggle button")) {
      b.classList.toggle("active", b.dataset.lang === lang);
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = classic ? "#06070d" : "#0c0d10";
  }

  function buildHeader() {
    const header = document.getElementById("site-header");
    header.className = "site-header";
    const pages = PAGES.filter(p => p.href !== "play.html");
    pages.splice(2,0,{href:"projects.html?cat=playables",ru:"Плейблы",en:"Playables"});
    const links = pages.map(p => {
      const cls = ["index.html","contact.html"].includes(p.href) ? "classic-nav" : "";
      return '<a class="'+cls+'" href="'+p.href+'">'+labels(p.ru,p.en)+'</a>';
    }).join("");
    header.innerHTML = `
      <div class="wrap">
        <nav class="nav">
          <a class="brand" href="index.html" aria-label="Sergey Chaliy">
            <img class="avatar modern-only" src="assets/img/preview/sergey.webp" width="48" height="48" alt="">
            <span class="mark classic-only">SC</span>
            <span class="classic-only">Sergey Chaliy</span>
            <span class="modern-only">${labels("Сергей Чалый","Sergey Chaliy")}</span>
          </a>
          <div class="nav-links" id="nav-links">
            ${links}
            <a class="mobile-contact" href="contact.html">${labels("Связаться","Get in touch")}</a>
          </div>
          <div class="nav-tools">
            <button type="button" class="view-mode" id="theme-switch">${switchIcon}<span></span></button>
            <div class="lang-toggle">
              <button data-lang="ru" lang="ru" aria-label="Русский">RU</button>
              <button data-lang="en" lang="en" aria-label="English">EN</button>
            </div>
            <a class="btn-cta" href="contact.html">${labels("Связаться","Get in touch")}${escapeLink}</a>
            <button type="button" class="nav-burger" id="nav-burger" aria-controls="nav-links" aria-expanded="false"><span></span><span></span><span></span></button>
          </div>
        </nav>
      </div>`;
    const burger = document.getElementById("nav-burger");
    const navLinks = document.getElementById("nav-links");
    const menu = open => {
      navLinks.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", String(open));
    };
    burger.addEventListener("click", () => {
      const open = !navLinks.classList.contains("open");
      menu(open);
      if (open) [...navLinks.children].find(a => a.offsetWidth)?.focus({preventScroll:true});
    });
    document.addEventListener("click", e => {
      if (!burger.contains(e.target)) menu(false);
    });
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && navLinks.classList.contains("open")) {
        menu(false);
        burger.focus();
      }
    });
    header.addEventListener("focusout", e => { if (!header.contains(e.relatedTarget)) menu(false); });
    for (const b of header.querySelectorAll(".lang-toggle button")) {
      b.addEventListener("click", () => {
        lang = b.dataset.lang;
        changePreference("lang", lang);
        catalog?.translate();
      });
    }
    document.getElementById("theme-switch").addEventListener("click", () => {
      const anchor = document.querySelector(".catalog");
      const offset = anchor?.getBoundingClientRect().top;
      changePreference("theme", document.documentElement.dataset.theme === "classic" ? "modern" : "classic");
      if (offset < 140) window.scrollBy({top:anchor.getBoundingClientRect().top-offset,behavior:"instant"});
    });
    syncHeader();
    const updateCurrent = () => {
      const playable = current === "projects.html" && new URLSearchParams(location.search).get("cat") === "playables";
      for (const link of navLinks.querySelectorAll("a")) {
        const active = link.getAttribute("href") === (playable ? "projects.html?cat=playables" : current);
        link.classList.toggle("active",active);
        if (active) link.setAttribute("aria-current","page");
        else link.removeAttribute("aria-current");
      }
    };
    updateCurrent();
    window.addEventListener("catalogchange", updateCurrent);
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
  }


  function buildFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    el.className = "site-footer";
    el.innerHTML = `
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand" href="index.html"><span class="mark classic-only">SC</span>${labels("Сергей Чалый","Sergey Chaliy")}</a>
            <p><span class="lang-ru">Unity-разработчик. Игры, XR, приложения, веб-сервисы и бэкенд.</span><span class="lang-en">Unity developer. Games, XR, apps, web services and backends.</span></p>
          </div>
          <div class="footer-cols">
            <div class="footer-col">
              <h4><span class="lang-ru">Навигация</span><span class="lang-en">Navigation</span></h4>
              ${PAGES.map((p) => `<a href="${p.href}"><span class="lang-ru">${p.ru}</span><span class="lang-en">${p.en}</span></a>`).join("")}
            </div>
            <div class="footer-col">
              <h4><span class="lang-ru">Ссылки</span><span class="lang-en">Links</span></h4>
              <a href="${LINKS.github}" target="_blank" rel="noopener">GitHub</a>
              <a href="${LINKS.drive}" target="_blank" rel="noopener">Google Drive</a>
              <a href="https://drive.google.com/drive/folders/1nR0olx8-1-thsmoInxm7jY6343RmcOsJ" target="_blank" rel="noopener">Demo Preview</a>
              <a href="${LINKS.tilda}" target="_blank" rel="noopener">Tilda</a>
              <a href="${LINKS.press}" target="_blank" rel="noopener"><span class="lang-ru">Публикация в прессе</span><span class="lang-en">Press coverage</span></a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© <span id="yr"></span> Sergey Chaliy. <span class="lang-ru">Все права защищены.</span><span class="lang-en">All rights reserved.</span></span>
          <div class="socials">
            <a href="${LINKS.github}" target="_blank" rel="noopener" aria-label="GitHub">${ICON.github}</a>
            <a href="${LINKS.tg}" target="_blank" rel="noopener" aria-label="Telegram">${ICON.tg}</a>
            <a href="${LINKS.mail}" aria-label="Email">${ICON.mail}</a>
            <a href="${LINKS.drive}" target="_blank" rel="noopener" aria-label="Drive">${ICON.drive}</a>
          </div>
        </div>
      </div>`;
    const yr = document.getElementById("yr");
    if (yr) yr.textContent = String(new Date().getFullYear());
  }

  /* ---------- 3D tilt ---------- */
  function attachTilt(el, max) {
    if (matchMedia("(hover:none), (prefers-reduced-motion:reduce)").matches) return;
    let raf;
    el.addEventListener("mousemove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-6px)`;
      });
    });
    el.addEventListener("mouseleave", () => {
      cancelAnimationFrame(raf);
      el.style.transform = "";
    });
  }

  /* ---------- hero canvas (particle constellation) ---------- */
  // Static neural-net (MLP-style) motif in the top-left corner — all pages
  function buildCornerNet() {
    if (document.getElementById("corner-net")) return;
    const L = [
      [[40, 55], [40, 110], [40, 165], [40, 220]],
      [[130, 30], [130, 80], [130, 130], [130, 180], [130, 230]],
      [[220, 80], [220, 130], [220, 180]],
    ];
    let lines = "";
    for (let k = 0; k < L.length - 1; k++)
      for (const a of L[k])
        for (const b of L[k + 1])
          lines += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="url(#cn)" stroke-width="1" opacity=".45"/>`;
    let nodes = "";
    for (const layer of L)
      for (const p of layer)
        nodes += `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="url(#cn)"/>`;
    const div = document.createElement("div");
    div.id = "corner-net";
    div.setAttribute("aria-hidden", "true");
    div.innerHTML =
      `<svg viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="cn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2fe6e0"/><stop offset=".5" stop-color="#4d7dff"/><stop offset="1" stop-color="#9a6bff"/>
        </linearGradient></defs>${lines}${nodes}
      </svg>`;
    document.body.appendChild(div);
  }

  // Ensure the background network canvas exists on every page
  function ensureNetCanvas() {
    if (document.getElementById("hero-canvas")) return;
    const c = document.createElement("canvas");
    c.id = "hero-canvas";
    document.body.insertBefore(c, document.body.firstChild);
  }

  function heroCanvas() {
    const cv = document.getElementById("hero-canvas");
    if (!cv) return;
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    const ctx = cv.getContext("2d");
    let w, h, pts, dpr, COUNT;
    const LINK = 150;          // node-to-node link distance
    const MOUSE_LINK = 220;    // node-to-cursor link distance
    const PULL = 120;          // cursor attraction radius
    const mouse = { x: -9999, y: -9999, on: false };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      COUNT = Math.max(22, Math.min(104, Math.floor((w * h) / 16000)));
    }
    function seed() {
      pts = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.32, vy: (Math.random() - 0.5) * 0.32,
      }));
    }
    let last = 0, animation;
    function tick(now) {
      if (document.hidden || reduced.matches) return;
      animation = requestAnimationFrame(tick);
      if (now - last < 32) return;
      last = now;
      const modern = document.documentElement.dataset.theme === "modern";
      ctx.clearRect(0, 0, w, h);

      for (const p of pts) {
        // gentle attraction toward the cursor
        if (mouse.on) {
          const dx = mouse.x - p.x, dy = mouse.y - p.y;
          const d = Math.hypot(dx, dy);
          if (d < PULL && d > 1) {
            const f = (1 - d / PULL) * 0.04;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        // Preserve the background drift after the mouse has stopped moving.
        if (Math.abs(p.vx) > .16) p.vx *= .97;
        if (Math.abs(p.vy) > .16) p.vy *= .97;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));
      }

      // node-to-node links
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y;
          const d2 = dx*dx + dy*dy;
          if (d2 >= LINK*LINK) continue;
          const d = Math.sqrt(d2);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(${modern ? "195,226,148" : "120,160,255"},${(1 - d / LINK) * 0.30})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }

      // node-to-cursor links + highlight
      if (mouse.on) {
        for (const p of pts) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < MOUSE_LINK) {
            const a = 1 - d / MOUSE_LINK;
            ctx.strokeStyle = `rgba(${modern ? "206,255,86" : "80,230,224"},${a * 0.55})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
            ctx.fillStyle = `rgba(${modern ? "206,255,86" : "120,240,235"},${0.5 + a * 0.5})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 + a * 1.8, 0, Math.PI * 2); ctx.fill();
          }
        }
        // cursor node
        ctx.fillStyle = modern ? "#ccff47" : "rgba(120,240,235,.95)";
        ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2); ctx.fill();
      }

      // base nodes
      for (const p of pts) {
        ctx.fillStyle = modern ? "#d9fda6bb" : "rgba(150,190,255,.8)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    }

    function resume() {
      cancelAnimationFrame(animation);
      if (reduced.matches) ctx.clearRect(0,0,w,h);
      else if (!document.hidden) animation = requestAnimationFrame(tick);
    }
    resize(); seed(); resume();
    document.addEventListener("visibilitychange", resume);
    reduced.addEventListener("change", resume);
    window.addEventListener("resize", () => { resize(); seed(); });
    window.addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; }, { passive: true });
    window.addEventListener("mouseout", () => { mouse.on = false; });
  }

  /* ---------- reveal on scroll ---------- */
  let io;
  function observeReveal(scope) {
    if (!("IntersectionObserver" in window)) {
      (scope || document).querySelectorAll("[data-reveal]").forEach((e) => e.classList.add("in"));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    }
    (scope || document).querySelectorAll("[data-reveal]:not(.in)").forEach((e) => io.observe(e));
  }

  /* ---------- counters ---------- */
  function counters() {
    const els = document.querySelectorAll("[data-count]");
    if (!els.length) return;
    const run = (el) => {
      const to = parseFloat(el.dataset.count);
      const dur = 1400; const start = performance.now();
      const pre = el.dataset.pre || ""; const suf = el.dataset.suf || "";
      const step = (now) => {
        const k = Math.min((now - start) / dur, 1);
        const e = 1 - Math.pow(1 - k, 3);
        el.textContent = pre + Math.round(to * e) + suf;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const o = new IntersectionObserver((ents) => {
      ents.forEach((en) => { if (en.isIntersecting) { run(en.target); o.unobserve(en.target); } });
    }, { threshold: 0.5 });
    els.forEach((e) => o.observe(e));
  }

  /* ---------- init ---------- */
  function init() {
    buildHeader();
    buildFooter();
    catalog?.start();
    document.querySelectorAll(".hero-visual .tilt-stack").forEach((s) => attachTilt(s, 8));
    buildCornerNet();
    ensureNetCanvas();
    heroCanvas();
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) counters();
    observeReveal(document);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
