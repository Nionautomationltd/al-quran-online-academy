/* =========================================================
   Al Quran Online Academy — Core interactions
   Navigation, preloader, WhatsApp links, FAQ, slider,
   course filter, teacher tabs, pricing currency, clocks.
   ========================================================= */
(() => {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  /* ---------- Toast notifications ---------- */
  let toastTimer;
  function toast(html, ms = 6500) {
    let el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML = `<i class="fa-solid fa-circle-info" aria-hidden="true"></i><div>${html}</div><button type="button" aria-label="Close notification">&times;</button>`;
    el.querySelector("button").addEventListener("click", () => el.classList.remove("is-visible"));
    requestAnimationFrame(() => el.classList.add("is-visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), ms);
  }
  window.AQOA = { toast };

  /* ---------- Preloader ---------- */
  const preloader = $(".preloader");
  const finishLoading = () => {
    document.body.classList.add("is-loaded");
    if (preloader) preloader.classList.add("is-hidden");
  };
  if (document.readyState === "complete") finishLoading();
  else window.addEventListener("load", finishLoading);
  setTimeout(finishLoading, 2200); // never block the page for long

  /* ---------- Sticky header ---------- */
  const header = $(".header");
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("is-scrolled", y > 20);
    if (toTop) toTop.classList.toggle("is-visible", y > 600);
    if (ring) {
      const max = document.documentElement.scrollHeight - innerHeight;
      ring.style.strokeDashoffset = String(138 - (max > 0 ? (y / max) * 138 : 0));
    }
  };

  /* ---------- Mobile navigation ---------- */
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  const setNav = (open) => {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  };
  if (toggle && nav) {
    toggle.addEventListener("click", () => setNav(toggle.getAttribute("aria-expanded") !== "true"));
    $$(".nav__link, .nav__cta", nav).forEach((a) => a.addEventListener("click", () => setNav(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });
    window.addEventListener("resize", () => { if (innerWidth > 1024) setNav(false); });
    $$(".nav__list li", nav).forEach((li, i) => li.style.setProperty("--i", i));
  }

  /* ---------- Active navigation state ---------- */
  const page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  $$(".nav__link").forEach((a) => {
    const target = (a.getAttribute("href") || "").split("#")[0].toLowerCase();
    if (target === page || (page === "" && target === "index.html")) {
      a.classList.add("is-active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------- Back to top ---------- */
  const toTop = $(".to-top");
  const ring = toTop ? $(".progress-ring circle", toTop) : null;
  if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Smooth scrolling for same-page anchors ---------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const el = document.getElementById(id.slice(1));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", id);
    });
  });

  /* ---------- Page transitions (internal .html links) ---------- */
  const curtain = $(".page-transition");
  if (curtain && !reduceMotion) {
    $$("a[href]").forEach((a) => {
      const href = a.getAttribute("href");
      if (!href || a.hasAttribute("data-whatsapp") || !/\.html(#.*)?$/.test(href) || a.target === "_blank" || href.startsWith("http")) return;
      a.addEventListener("click", (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        const samePage = href.split("#")[0].toLowerCase() === page;
        if (samePage) return;
        e.preventDefault();
        curtain.classList.add("is-active");
        setTimeout(() => { location.href = href; }, 320);
      });
    });
    window.addEventListener("pageshow", () => curtain.classList.remove("is-active"));
  }

  /* ---------- WhatsApp links ---------- */
  const waNumber = String(CFG.whatsappNumber || "").replace(/\D/g, "");
  const waLink = (text) => `https://wa.me/${waNumber}?text=${encodeURIComponent(text || CFG.whatsappMessage || "")}`;
  window.AQOA.waNumber = waNumber;
  window.AQOA.waLink = waLink;
  $$("[data-whatsapp]").forEach((a) => {
    const text = a.getAttribute("data-wa-text") || CFG.whatsappMessage;
    if (waNumber) {
      a.setAttribute("href", waLink(text));
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    } else {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        toast('Our WhatsApp number hasn\'t been published yet. Please use the <a href="contact.html#contact-form" style="color:#E9D48A;text-decoration:underline">contact form</a> or <a href="free-trial.html" style="color:#E9D48A;text-decoration:underline">free trial form</a> for now.');
      });
    }
  });

  /* ---------- Fill in configured contact details ---------- */
  if (CFG.email) {
    $$("[data-email]").forEach((el) => {
      el.textContent = CFG.email;
      el.classList.remove("ph");
      if (el.tagName === "A") el.setAttribute("href", `mailto:${CFG.email}`);
    });
  }
  if (waNumber) {
    $$("[data-phone]").forEach((el) => { el.textContent = `+${waNumber}`; el.classList.remove("ph"); });
  }

  /* ---------- Social links: show only the ones configured ---------- */
  const social = CFG.social || {};
  $$("[data-social]").forEach((a) => {
    const url = social[a.dataset.social];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; } else a.remove();
  });
  $$("[data-socials]").forEach((w) => { if (!w.children.length) w.remove(); });

  /* ---------- Footer year ---------- */
  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- FAQ accordion ---------- */
  $$(".faq-item").forEach((item, idx) => {
    const btn = $(".faq-q", item);
    const panel = $(".faq-a", item);
    if (!btn || !panel) return;
    const pid = panel.id || `faq-panel-${idx}`;
    panel.id = pid;
    btn.setAttribute("aria-controls", pid);
    btn.setAttribute("aria-expanded", item.classList.contains("is-open") ? "true" : "false");
    btn.addEventListener("click", () => {
      const open = !item.classList.contains("is-open");
      const group = item.closest(".faq");
      if (open && group && group.dataset.single !== "false") {
        $$(".faq-item.is-open", group).forEach((o) => {
          o.classList.remove("is-open");
          $(".faq-q", o).setAttribute("aria-expanded", "false");
        });
      }
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });

  /* FAQ search (faq.html) */
  const faqSearch = $("#faq-search");
  if (faqSearch) {
    const empty = $(".faq-empty");
    faqSearch.addEventListener("input", () => {
      const q = faqSearch.value.trim().toLowerCase();
      let shown = 0;
      $$(".faq-item").forEach((it) => {
        const hit = !q || it.textContent.toLowerCase().includes(q);
        it.style.display = hit ? "" : "none";
        if (hit) shown++;
      });
      $$(".faq-group-title").forEach((t) => {
        const list = t.nextElementSibling;
        const any = list && $$(".faq-item", list).some((it) => it.style.display !== "none");
        t.style.display = any ? "" : "none";
      });
      if (empty) empty.style.display = shown ? "none" : "block";
    });
  }

  /* ---------- Testimonial slider (native scroll-snap) ---------- */
  $$(".slider").forEach((slider) => {
    const track = $(".slider__track", slider);
    const slides = $$(".slide", track);
    const dotsWrap = $(".slider__dots", slider);
    if (!track || !slides.length) return;
    const perView = () => Math.max(1, Math.round(track.clientWidth / slides[0].getBoundingClientRect().width));
    const pages = () => Math.max(1, slides.length - perView() + 1);
    let current = 0;
    const renderDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = Array.from({ length: pages() }, (_, i) =>
        `<button type="button" class="slider__dot${i === current ? " is-active" : ""}" aria-label="Go to testimonial ${i + 1}"></button>`).join("");
      $$(".slider__dot", dotsWrap).forEach((d, i) => d.addEventListener("click", () => go(i)));
    };
    const go = (i) => {
      const n = pages();
      current = (i + n) % n;
      track.scrollTo({ left: slides[current].offsetLeft - track.offsetLeft, behavior: reduceMotion ? "auto" : "smooth" });
    };
    const sync = () => {
      const left = track.scrollLeft;
      let best = 0, dist = Infinity;
      slides.forEach((s, i) => { const d = Math.abs(s.offsetLeft - track.offsetLeft - left); if (d < dist) { dist = d; best = i; } });
      current = Math.min(best, pages() - 1);
      $$(".slider__dot", dotsWrap || document.createElement("div")).forEach((d, i) => d.classList.toggle("is-active", i === current));
    };
    $(".slider__btn--prev", slider)?.addEventListener("click", () => go(current - 1));
    $(".slider__btn--next", slider)?.addEventListener("click", () => go(current + 1));
    track.addEventListener("scroll", () => { clearTimeout(track._t); track._t = setTimeout(sync, 80); }, { passive: true });
    track.setAttribute("tabindex", "0");
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
    });
    window.addEventListener("resize", () => { renderDots(); sync(); });
    renderDots();
    // gentle autoplay that pauses on hover/focus
    if (!reduceMotion) {
      let paused = false;
      ["mouseenter", "focusin", "touchstart"].forEach((ev) => slider.addEventListener(ev, () => { paused = true; }, { passive: true }));
      ["mouseleave", "focusout"].forEach((ev) => slider.addEventListener(ev, () => { paused = false; }));
      setInterval(() => { if (!paused && !document.hidden) go(current + 1); }, 6500);
    }
  });

  /* ---------- Course filter (courses.html) ---------- */
  const chips = $$(".course-filter .chip");
  if (chips.length) {
    chips.forEach((chip) => chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-pressed", String(c === chip)); });
      $$("[data-level]").forEach((card) => {
        const levels = card.dataset.level.split(" ");
        card.classList.toggle("is-filtered-out", f !== "all" && !levels.includes(f));
      });
    }));
  }

  /* ---------- Teacher tabs (teachers.html) ---------- */
  const tabs = $$(".tabs .tab");
  if (tabs.length) {
    tabs.forEach((tab) => tab.addEventListener("click", () => {
      const f = tab.dataset.filter;
      tabs.forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", String(t === tab)); });
      $$("[data-teacher]").forEach((card) => card.classList.toggle("is-filtered-out", f !== "all" && card.dataset.teacher !== f));
    }));
  }

  /* ---------- Pricing currency switcher ---------- */
  const currencySelect = $("#currency");
  const prices = CFG.pricing || {};
  const renderPrices = (code) => {
    const p = prices[code];
    if (!p) return;
    $$("[data-price]").forEach((el) => {
      const v = p[el.dataset.price];
      el.textContent = v != null ? `${p.symbol}${v}` : "—";
    });
    $$("[data-currency-code]").forEach((el) => { el.textContent = code; });
  };
  if ($$("[data-price]").length) {
    let start = CFG.defaultCurrency || "USD";
    try { start = localStorage.getItem("aqoa-currency") || start; } catch (e) { /* storage unavailable */ }
    if (!prices[start]) start = CFG.defaultCurrency || "USD";
    if (currencySelect) {
      currencySelect.innerHTML = Object.keys(prices).map((c) => `<option value="${c}">${c}</option>`).join("");
      currencySelect.value = start;
      currencySelect.addEventListener("change", () => {
        renderPrices(currencySelect.value);
        try { localStorage.setItem("aqoa-currency", currencySelect.value); } catch (e) { /* ignore */ }
      });
    }
    renderPrices(start);
  }

  /* ---------- World clocks (time-zone scheduling helper) ---------- */
  const clocks = $$("[data-tz]");
  if (clocks.length) {
    const tick = () => clocks.forEach((c) => {
      try {
        $("strong", c).textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.dataset.tz }).format(new Date());
      } catch (e) { $("strong", c).textContent = "--:--"; }
    });
    tick();
    setInterval(tick, 30000);
  }
  const localTz = $$("[data-local-tz]");
  if (localTz.length) {
    let tz = "your local time zone";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || tz; } catch (e) { /* ignore */ }
    localTz.forEach((el) => { el.textContent = tz.replace(/_/g, " "); });
  }

  /* ---------- Pre-select course / plan from the link (free-trial.html#course-tajweed, #plan-standard) ---------- */
  const preselect = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    const m = h.match(/^(course|plan)-(.+)$/);
    if (!m) return;
    const sel = document.getElementById(m[1]);
    if (!sel) return;
    if ($$("option", sel).some((o) => o.value === m[2])) {
      sel.value = m[2];
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    }
    const form = $("#trial-form");
    if (form) setTimeout(() => form.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }), 300);
  };
  preselect();
  window.addEventListener("hashchange", preselect);
})();
