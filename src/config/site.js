// Central site configuration. Values come from .env (VITE_* prefixed).
// Fallbacks keep the site functional if env values are missing.

const env = import.meta.env;

export const siteConfig = {
  url: env.VITE_SITE_URL || "https://fentonsit.lk",

  contact: {
    phone: env.VITE_CONTACT_PHONE || "+94112102102",
    phoneDisplay: env.VITE_CONTACT_PHONE_DISPLAY || "+94 112 102 102",
    email: env.VITE_CONTACT_EMAIL || "info@hayleysfentons.com",
    address:
      env.VITE_CONTACT_ADDRESS ||
      "JFI Tower III, 11th Floor, 75, Piyadasa Sirisena Mawatha, Colombo 10, Sri Lanka.",
  },

  social: {
    facebook: env.VITE_SOCIAL_FACEBOOK || "",
    linkedin: env.VITE_SOCIAL_LINKEDIN || "",
    whatsapp: env.VITE_SOCIAL_WHATSAPP || "",
    instagram: env.VITE_SOCIAL_INSTAGRAM || "",
  },

  analytics: {
    gaMeasurementId: env.VITE_GA_MEASUREMENT_ID || "",
  },
};

export default siteConfig;
