import type { Locale } from "../dictionaries/i18n";

export function getTrialUrl(locale: Locale) {
  const origin = process.env.ARTEXO_TRIAL_APP_ORIGIN?.trim() || (process.env.VERCEL_ENV === "production" ? "https://app.artexo.app" : "");
  if (!origin) return null;
  const url = new URL(origin);
  const local = ["localhost", "127.0.0.1"].includes(url.hostname);
  if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
      url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("ARTEXO_TRIAL_APP_ORIGIN must be an application origin");
  }
  return new URL(`/${locale}/trial`, url.origin).href;
}

export const siteConfig = {
  name: "artexoApp",
  url: "https://www.artexo.app",
  getStartedUrl: "#iletisim",
  ogImage: "/artexo-logo.png",
  description:
    "artexoApp; kuaforler, guzellik merkezleri, klinikler, psikologlar ve diyetisyenler icin gelistirilmis akilli online randevu platformudur.",
  version: "v1.0",
  links: {
    twitter: "https://www.artexo.app",
    github: "https://www.artexo.app",
    email: "mailto:info@artexo.app",
  },
  pricing: {
    pro: "#iletisim",
    team: "#iletisim",
  },
  stats: {
    figma: 10989,
    github: 2078,
    cli: 21675,
    total: "34.7k+",
    updated: "24 Jun 2026",
    sections: 74,
    illustrations: 23,
    animations: 15,
    templates: 7,
  },
};

export type SiteConfig = typeof siteConfig;
