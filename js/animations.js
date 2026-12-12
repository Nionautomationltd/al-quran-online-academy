/* =========================================================
   Al Quran Online Academy — Animations
   Scroll reveal, hero word reveal, counters, parallax.
   Lightweight IntersectionObserver code, no libraries.
   ========================================================= */
(() => {
  "use strict";

  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Split headline into words for the text reveal ---------- */
  $$(".reveal-words").forEach((el) => {
    let i = 0;
    const walk = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const span = document.createElement("span");
            span.className = "word";
            span.style.setProperty("--i", i++);
            span.textContent = part;
            frag.appendChild(span);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    };
    el.setAttribute("aria-label", el.textContent.trim().replace(/\s+/g, " "));
    walk(el);
    $$(".word", el).forEach((w) => w.setAttribute("aria-hidden", "true"));
    const start = () => el.classList.add("is-in");
    if (document.body.classList.contains("is-loaded")) start();
    else window.addEventListener("load", () => setTimeout(start, 250));
    setTimeout(start, 2400);
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$("[data-reveal]");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    // Image reveals start fully clipped, which some browsers treat as "not intersecting",
    // so they are triggered by watching their parent element instead.
    const proxyMap = new Map();
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (proxyMap.get(entry.target) || [entry.target]).forEach((el) => el.classList.add("is-visible"));
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach((el) => {
      if (el.dataset.reveal === "image" && el.parentElement) {
        const host = el.parentElement;
        const list = proxyMap.get(host) || [host.hasAttribute("data-reveal") ? host : null].filter(Boolean);
        list.push(el);
        proxyMap.set(host, list);
        revealObserver.observe(host);
      } else if (!proxyMap.has(el)) {
        revealObserver.observe(el);
      }
    });
  }

  /* Stagger children automatically: <div data-stagger> children get increasing delays */
  $$("[data-stagger]").forEach((group) => {
    const step = parseFloat(group.dataset.stagger) || 0.1;
    Array.from(group.children).forEach((child, i) => {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "up");
      child.style.setProperty("--delay", `${(i % 6) * step}s`);
      if (reduceMotion) child.classList.add("is-visible");
    });
  });
  // observe children added by data-stagger
  if (!reduceMotion && "IntersectionObserver" in window) {
    const staggerObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); staggerObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
    $$("[data-stagger] > [data-reveal]:not(.is-visible)").forEach((el) => staggerObserver.observe(el));
  }

  /* ---------- Animated counters (verified facts only) ---------- */
  const counters = $$("[data-count]");
  const runCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = target.toLocaleString("en-US"); return; }
    const dur = 1800;
    const t0 = performance.now();
    const frame = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("en-US");
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  };
  if (counters.length) {
    if (!("IntersectionObserver" in window)) counters.forEach(runCounter);
    else {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { runCounter(entry.target); counterObserver.unobserve(entry.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* ---------- Subtle parallax ---------- */
  const parallaxEls = $$("[data-parallax]");
  if (parallaxEls.length && !reduceMotion) {
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      parallaxEls.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- Card tilt on pointer (desktop only) ---------- */
  if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    $$("[data-tilt]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
})();
