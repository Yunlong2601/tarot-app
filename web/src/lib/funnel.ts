import { BASE, NEWSLETTER_FORM_ACTION, PRO_CHECKOUT_URL } from "../config.ts";

type Locale = "en" | "zh-hans" | "zh-hant" | "es" | "de" | "ja" | "fr" | "ru";
const prefix = (loc: Locale) => (loc === "en" ? "" : `${loc}/`);

export const newsletterConfigured = () => NEWSLETTER_FORM_ACTION.trim().length > 0;
export const checkoutConfigured = () => PRO_CHECKOUT_URL.trim().length > 0;

export const checkoutHref = (locale: Locale) =>
  checkoutConfigured() ? PRO_CHECKOUT_URL : `${BASE}${prefix(locale)}pro`.replace(/\/$/, "") || "/pro";

export const readingSheetPdf = (locale: Locale) => {
  const file = locale === "zh-hans" || locale === "zh-hant" ? "reading-sheet-zh-hans.pdf" : "reading-sheet-en.pdf";
  return `${BASE}downloads/${file}`;
};

export const proJournalPdf = (locale: Locale) => {
  const file = locale === "zh-hans" || locale === "zh-hant" ? "pro-journal-zh-hans.pdf" : "pro-journal-en.pdf";
  return `${BASE}downloads/${file}`;
};
