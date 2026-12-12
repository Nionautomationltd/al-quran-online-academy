# Al Quran Online Academy: Website

A complete static website (HTML5, CSS3 and vanilla JavaScript) for an international online Quran academy. It has no frameworks, no build step and no backend. Upload the folder to any static host (Netlify, Vercel, GitHub Pages, cPanel hosting, Cloudflare Pages) and it runs.

## Pages

| File | Purpose |
|---|---|
| `index.html` | Home: hero, trust strip, popular courses, why choose us, Quran facts counters, how it works, teachers, testimonials slider, pricing preview, worldwide clocks, FAQ, CTA |
| `about.html` | Introduction, mission and vision, philosophy, methodology, commitment, learning environment, benefits of online learning |
| `courses.html` | Nine detailed courses with outcomes, level, course facts and an Enroll button, plus a level filter and jump links |
| `teachers.html` | Male and female teacher profiles (placeholders) with a filter, teaching approach, interaction and selection standards |
| `pricing.html` | Basic, Standard (recommended) and Premium plans, a currency switcher, a comparison table and pricing FAQs |
| `free-trial.html` | Full registration form with validation, time-zone detection and course or plan pre-selection |
| `contact.html` | WhatsApp, email, phone and support cards, a contact form, teaching hours and world clocks |
| `faq.html` | 18 questions in 4 groups, with search and an accordion (plus FAQPage structured data) |

## Before you launch: fill in your real information

Everything marked with a **dashed gold highlight** on the site is a placeholder. Nothing about the academy has been invented: there are no student counts, reviews, certifications or contact details.

Already filled in: logo, WhatsApp (+92 318 6797228), email (abuabdullahu94@gmail.com), and Facebook, Instagram and TikTok links.

1. **`js/config.js`** is the main settings file:
   - `whatsappNumber`: digits only, with country code (e.g. `447700900123`). Every WhatsApp button then opens `https://wa.me/<number>?text=…` with a pre-filled message. While it is empty, the buttons show a notice instead of opening a chat with a wrong number.
   - `email`: this replaces the email placeholders site-wide.
   - `formEndpoint`: see *Forms* below.
   - `pricing`: monthly prices per plan and currency. **The current values are samples.**
   - `social`: Facebook, Instagram, YouTube and TikTok URLs. Icons with no URL are hidden.
2. **Search the HTML for `class="ph"`.** Each match is a placeholder to replace: teacher names, qualifications, teaching hours, policies, address and so on.
3. **Teachers:** add real names and photos. Publish Ijazah or other credentials **only after you have verified them.**
4. **Testimonials** (`index.html`) are labelled sample content. Replace them with genuine feedback, given with permission, or remove the section.
5. **Domain:** replace `https://www.your-domain.com/` in every page's `<head>` (canonical and Open Graph tags), in `robots.txt` and in `sitemap.xml`. A find-and-replace across the folder does it in one step.

## Forms (free trial and contact)

The site is frontend-only, so the forms **cannot deliver messages on their own.**

- **Demo mode** (`formEndpoint` is empty): the form fully validates the input, then tells the visitor plainly that nothing was sent. It offers to copy their details, or to send them by WhatsApp once a number is configured. It never shows a fake "submitted successfully" message.
- **Live mode:** create a form at a service such as Formspree, Getform, Basin or Web3Forms, or point the form at your own API. Then paste the endpoint URL into `formEndpoint`. The forms POST JSON (all fields, plus the visitor's detected time zone) and show a real success or error message based on the response.
- A hidden honeypot field filters out simple spam bots. For heavier spam, add the service's CAPTCHA.

You can link straight to a pre-selected course or plan:
`free-trial.html#course-tajweed`, `free-trial.html#plan-standard` (course slugs: `noorani-qaida`, `quran-reading`, `tajweed`, `hifz`, `translation`, `tafseer`, `islamic-studies`, `duas-kalimas`, `arabic`).

## Images

All artwork in `assets/images/` is original SVG made for this project, so it is copyright-safe and lightweight:

- `hero-quran.svg`: an open Quran on a rehal under a mihrab arch
- `online-class.svg`: a one-to-one lesson on a laptop
- `arches.svg`: Islamic architecture
- `kids-learning.svg`: a child's Qaida study corner
- `pattern.svg` and `pattern-light.svg`: geometric 8-point star tiles used as backgrounds
- `logo-mark.png` (header logo), `logo-full.png` (footer logo with Urdu name), `og-image.png` (1200×630 social preview) and `assets/icons/` (favicon and app icons)

To use photographs instead, put them in `assets/images/` (WebP or JPEG, about 1200px wide) and change the `src` of the matching `<img>`. Good free sources are Unsplash and Pexels. Search for "open Quran", "Quran reading", "mosque architecture" or "Islamic pattern", and check each photo's licence. Keep the `alt` text descriptive.

## SEO

- Each page has its own title, meta description, canonical link, Open Graph and Twitter tags
- One H1 per page, with a logical H2 and H3 structure and semantic landmarks
- Structured data: `EducationalOrganization` on the home page and `FAQPage` on the FAQ page
- `robots.txt` and `sitemap.xml` are included. After launch, submit the sitemap in **Google Search Console** and **Bing Webmaster Tools**. When you add pages, add them to `sitemap.xml` and update `<lastmod>`.
- Target phrases (online Quran academy, learn Quran online, Quran classes for kids, Quran with Tajweed online, online Hifz classes, female Quran teacher online, Quran classes for adults, online Islamic studies) appear naturally in titles, headings and copy, without keyword stuffing.
- Ideas for later: a blog with guides (such as "How to learn Tajweed at home"), landing pages per audience (kids, sisters, adults) and a Google Business Profile if you have a registered address.

## Animation and accessibility

- Includes a preloader (capped at about 2 seconds), word-by-word hero text reveal, scroll reveals, image reveals, staggered cards, floating geometric stars, subtle parallax, card tilt on desktop, animated counters (real Quran facts only), page-fade transitions, an accordion, a scroll-snap testimonial slider and a back-to-top button with a scroll-progress ring.
- **All motion switches off** when the visitor's system has *reduce motion* turned on.
- Includes a skip link, visible focus rings, ARIA on the menu, accordion, slider and tabs, form errors linked to their fields, 44px+ touch targets and 16px form inputs (no iOS zoom).
- No JavaScript libraries are used. Font Awesome (icons) and Google Fonts (Cormorant Garamond, Manrope and Amiri for Arabic) load from CDNs.

## Folder structure

```
al-quran-online-academy/
├── index.html, about.html, courses.html, teachers.html,
│   pricing.html, free-trial.html, contact.html, faq.html
├── css/   style.css · responsive.css · animations.css
├── js/    config.js · main.js · forms.js · animations.js
├── assets/ images/ · icons/ · fonts/ (empty, for self-hosted fonts)
├── robots.txt
└── sitemap.xml
```

## Quranic references used

All translations are from Sahih International. Verify them with your teachers before publishing.

- Al-Muzzammil 73:4 · Al-Qamar 54:17 · Al-ʿAlaq 96:1 · Ta-Ha 20:114 · Sad 38:29 · Yusuf 12:2
- Hadith: "The best of you are those who learn the Quran and teach it." (Sahih al-Bukhari 5027)
