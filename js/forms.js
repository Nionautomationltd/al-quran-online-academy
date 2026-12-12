/* =========================================================
   Al Quran Online Academy — Forms
   Validation for the free-trial and contact forms.

   HOW SUBMISSION WORKS
   - If SITE_CONFIG.formEndpoint is set (js/config.js), the form POSTs JSON there.
   - If it is empty, the form runs in DEMO MODE: it validates the data and tells
     the visitor clearly that nothing was sent. It never fakes a successful submission.
   ========================================================= */
(() => {
  "use strict";

  const CFG = window.SITE_CONFIG || {};
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => Array.from(root.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Country list (free-trial & contact) ---------- */
  const COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "United Arab Emirates", "Saudi Arabia", "Germany", "France",
    "Afghanistan", "Albania", "Algeria", "Austria", "Azerbaijan", "Bahrain", "Bangladesh", "Belgium", "Bosnia and Herzegovina", "Brazil", "Brunei",
    "Denmark", "Egypt", "Finland", "Gambia", "Ghana", "Greece", "India", "Indonesia", "Iraq", "Ireland", "Italy", "Jordan", "Kazakhstan", "Kenya",
    "Kosovo", "Kuwait", "Kyrgyzstan", "Lebanon", "Libya", "Malaysia", "Maldives", "Mali", "Mauritius", "Morocco", "Netherlands", "New Zealand",
    "Nigeria", "Norway", "Oman", "Pakistan", "Palestine", "Philippines", "Poland", "Portugal", "Qatar", "Senegal", "Sierra Leone", "Singapore",
    "Somalia", "South Africa", "Spain", "Sri Lanka", "Sudan", "Sweden", "Switzerland", "Tajikistan", "Tanzania", "Trinidad and Tobago", "Tunisia",
    "Turkey", "Uganda", "Uzbekistan", "Yemen"];
  $$("select[data-countries]").forEach((sel) => {
    const top = COUNTRIES.slice(0, 8);
    const rest = COUNTRIES.slice(8);
    sel.insertAdjacentHTML("beforeend",
      `<optgroup label="Popular">${top.map((c) => `<option>${c}</option>`).join("")}</optgroup>` +
      `<optgroup label="All countries">${rest.map((c) => `<option>${c}</option>`).join("")}</optgroup>` +
      `<option value="Other">Other</option>`);
  });

  /* Fill the visitor's time zone into hidden fields */
  let tz = "";
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* ignore */ }
  $$("input[name='timezone']").forEach((el) => { el.value = tz; });

  /* ---------- Validation rules ---------- */
  const RULES = {
    name: (v) => v.trim().length >= 2 && /^[\p{L}\p{M}' .-]+$/u.test(v.trim()) || "Please enter a full name (letters only).",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address, e.g. name@example.com.",
    phone: (v) => { const d = v.replace(/[\s()+-]/g, ""); return (/^\d{7,15}$/.test(d)) || "Enter your WhatsApp number with country code, digits only (7–15 digits)."; },
    age: (v) => { const n = Number(v); return (Number.isInteger(n) && n >= 3 && n <= 99) || "Please enter an age between 3 and 99."; },
    select: (v) => v !== "" || "Please choose an option.",
    message: (v) => v.trim().length >= 10 || "Please write at least 10 characters.",
    text: (v) => v.trim().length >= 2 || "Please fill in this field."
  };

  function fieldOf(input) { return input.closest(".field"); }

  function setError(field, msg) {
    if (!field) return;
    const err = $(".field-error", field);
    field.classList.toggle("has-error", !!msg);
    field.classList.toggle("is-valid", !msg);
    if (err) err.textContent = msg || "";
    $$("input, select, textarea", field).forEach((i) => {
      if (msg) i.setAttribute("aria-invalid", "true"); else i.removeAttribute("aria-invalid");
    });
  }

  function validateInput(input) {
    const field = fieldOf(input);
    const required = input.hasAttribute("required");
    const rule = input.dataset.rule;
    let value = input.value;

    if (input.type === "radio") {
      const group = $$(`input[name="${input.name}"]`, input.form);
      const checked = group.some((r) => r.checked);
      const msg = required && !checked ? "Please choose one option." : "";
      setError(field, msg);
      return !msg;
    }
    if (input.type === "checkbox") {
      const msg = required && !input.checked ? "Please tick this box to continue." : "";
      setError(field, msg);
      return !msg;
    }
    if (!required && value.trim() === "") { field && field.classList.remove("has-error", "is-valid"); input.removeAttribute("aria-invalid"); return true; }
    if (required && value.trim() === "") { setError(field, "This field is required."); return false; }
    const res = rule && RULES[rule] ? RULES[rule](value) : true;
    const msg = res === true ? "" : res;
    setError(field, msg);
    return !msg;
  }

  function collect(form) {
    const data = {};
    new FormData(form).forEach((v, k) => { data[k] = typeof v === "string" ? v.trim() : v; });
    return data;
  }

  function summary(data, labels) {
    return Object.entries(labels)
      .filter(([k]) => data[k])
      .map(([k, label]) => `${label}: ${data[k]}`)
      .join("\n");
  }

  function showStatus(form, type, html) {
    const box = $(".form-status", form);
    if (!box) return;
    box.className = `form-status form-status--${type} is-visible`;
    box.innerHTML = html;
    box.setAttribute("tabindex", "-1");
    box.focus({ preventScroll: true });
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ---------- Wire up each form ---------- */
  $$("form[data-validate]").forEach((form) => {
    const inputs = $$("input, select, textarea", form).filter((i) => i.type !== "hidden" && i.name !== "website");
    const labels = JSON.parse(form.dataset.labels || "{}");
    const submitBtn = $("button[type='submit']", form);

    inputs.forEach((input) => {
      const ev = input.tagName === "SELECT" || input.type === "radio" || input.type === "checkbox" ? "change" : "blur";
      input.addEventListener(ev, () => validateInput(input));
      input.addEventListener("input", () => { if (fieldOf(input)?.classList.contains("has-error")) validateInput(input); });
    });

    // live character counter for message boxes
    $$("textarea[maxlength]", form).forEach((ta) => {
      const out = $(`[data-counter-for="${ta.id}"]`, form);
      if (!out) return;
      const upd = () => { out.textContent = `${ta.value.length} / ${ta.maxLength}`; };
      ta.addEventListener("input", upd); upd();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      // honeypot: bots fill hidden "website" field
      if (form.website && form.website.value) return;

      const seen = new Set();
      let firstBad = null;
      inputs.forEach((input) => {
        if (input.type === "radio") { if (seen.has(input.name)) return; seen.add(input.name); }
        const ok = validateInput(input);
        if (!ok && !firstBad) firstBad = input;
      });

      if (firstBad) {
        const count = $$(".field.has-error", form).length;
        showStatus(form, "error", `<h3><i class="fa-solid fa-triangle-exclamation"></i> Please check the form</h3><p>${count} field${count > 1 ? "s need" : " needs"} your attention. The problems are highlighted in red.</p>`);
        setTimeout(() => firstBad.focus(), 350);
        return;
      }

      const data = collect(form);
      data.formName = form.dataset.formName || form.id;
      data.submittedAt = new Date().toString();
      const text = `${form.dataset.formName || "Website enquiry"} — ${CFG.academyName || "Al Quran Online Academy"}\n\n${summary(data, labels)}`;

      submitBtn?.classList.add("is-loading");
      submitBtn?.setAttribute("disabled", "");

      // ---- Real submission when an endpoint is configured ----
      if (CFG.formEndpoint) {
        try {
          const res = await fetch(CFG.formEndpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          showStatus(form, "success", `<h3><i class="fa-solid fa-circle-check"></i> JazakAllahu khayran, ${esc(data.studentName || data.name || "")}!</h3><p>${esc(form.dataset.successMessage || "Your message has been received. We will contact you soon, in shā’ Allāh.")}</p>`);
          form.reset();
          $$(".field", form).forEach((f) => f.classList.remove("is-valid", "has-error"));
        } catch (err) {
          showStatus(form, "error", `<h3><i class="fa-solid fa-triangle-exclamation"></i> We couldn't send your form</h3><p>Something went wrong while sending (${esc(err.message)}). Your details are still in the form — please try again in a moment${window.AQOA?.waNumber ? " or message us on WhatsApp." : "."}</p>`);
        } finally {
          submitBtn?.classList.remove("is-loading");
          submitBtn?.removeAttribute("disabled");
        }
        return;
      }

      // ---- DEMO MODE: no backend connected ----
      await new Promise((r) => setTimeout(r, 700));
      submitBtn?.classList.remove("is-loading");
      submitBtn?.removeAttribute("disabled");
      const wa = window.AQOA?.waNumber ? window.AQOA.waLink(text) : "";
      showStatus(form, "demo",
        `<h3><i class="fa-solid fa-flask"></i> Your details look good — but they have not been sent</h3>
         <p>This website is in <strong>demo mode</strong>: the academy has not connected a form service yet, so this form cannot deliver messages. Nothing was submitted.</p>
         <p>${wa ? "You can send the same details to us directly on WhatsApp:" : "To reach the academy now, copy your details and send them through the contact options on this site."}</p>
         <div class="btn-row">
           ${wa ? `<a class="btn btn--whatsapp btn--sm" href="${esc(wa)}" target="_blank" rel="noopener"><i class="fa-brands fa-whatsapp"></i> Send via WhatsApp</a>` : ""}
           <button type="button" class="btn btn--outline btn--sm" data-copy><i class="fa-regular fa-copy"></i> Copy my details</button>
         </div>`);
      const copyBtn = $("[data-copy]", form);
      copyBtn?.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
        } catch (err) {
          copyBtn.innerHTML = '<i class="fa-solid fa-xmark"></i> Copy not allowed here';
        }
      });
    });

    form.addEventListener("reset", () => {
      setTimeout(() => {
        $$(".field", form).forEach((f) => f.classList.remove("is-valid", "has-error"));
        const box = $(".form-status", form);
        if (box) box.className = "form-status";
        $$("input[name='timezone']", form).forEach((el) => { el.value = tz; });
      });
    });
  });
})();
