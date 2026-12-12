/* =========================================================
   Al Quran Online Academy — SITE CONFIGURATION
   ---------------------------------------------------------
   This is the ONE file to edit before going live.
   Everything here is a placeholder until you replace it.
   ========================================================= */

window.SITE_CONFIG = {
  academyName: "Al Quran Online Academy",

  /* WhatsApp number in international format, digits only, no "+" or spaces.
     Example format: 447700900123 (UK) or 15551234567 (US).
     While this is empty, WhatsApp buttons show a notice instead of opening a chat. */
  whatsappNumber: "923186797228",

  /* Default message pre-filled when someone opens WhatsApp from the site. */
  whatsappMessage: "Assalamu alaikum! I'd like to know more about Quran classes at Al Quran Online Academy.",

  /* Public contact email shown on the site (leave empty to keep the placeholder). */
  email: "abuabdullahu94@gmail.com",

  /* Social profile URLs. Leave empty to hide that icon in the footer. */
  social: {
    facebook: "https://www.facebook.com/share/1NEuMeL5Zb/",
    instagram: "https://www.instagram.com/hafizusman280/",
    tiktok: "https://www.tiktok.com/@user1242502679409",
    youtube: ""
  },

  /* Form submission endpoint.
     Paste the URL from a form service (e.g. Formspree, Getform, Basin) or your own API.
     The forms POST JSON to this URL. While empty, forms run in DEMO MODE:
     they validate input but do NOT send anything, and they tell the visitor so. */
  formEndpoint: "",

  /* SAMPLE monthly prices per plan and currency. These are NOT real fees.
     Replace every value with your academy's actual pricing. */
  pricing: {
    USD: { symbol: "$",   basic: 35,  standard: 55,  premium: 80 },
    GBP: { symbol: "£",   basic: 28,  standard: 44,  premium: 64 },
    EUR: { symbol: "€",   basic: 32,  standard: 50,  premium: 74 },
    CAD: { symbol: "C$",  basic: 48,  standard: 75,  premium: 110 },
    AUD: { symbol: "A$",  basic: 54,  standard: 84,  premium: 122 },
    AED: { symbol: "AED ", basic: 130, standard: 200, premium: 295 },
    SAR: { symbol: "SAR ", basic: 130, standard: 205, premium: 300 }
  },
  defaultCurrency: "USD"
};
