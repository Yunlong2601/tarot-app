/** Where the site is published (canonical links, the sitemap, share previews
 * and every link between pages). */
export const SITE_URL = "https://shentarot.com/";

/** Store pages for the download buttons. Leave empty until the app is live:
 * the site then says "Coming soon" instead of showing a dead button. */
export const APP_STORE_URL = "";
export const PLAY_STORE_URL = "";

export const SUPPORT_EMAIL = "shenyunlongbusiness@gmail.com";

/** Kit (or other) newsletter form action URL. Leave empty until the owner
 * pastes the live form URL. The signup then offers the free reading-sheet
 * download instead of posting nowhere. */
export const NEWSLETTER_FORM_ACTION = "";

/** Stripe Payment Link, Gumroad, or similar checkout URL for the Pro Pack.
 * Leave empty until the owner pastes the live URL. "Get Pro Pack" buttons
 * then open the Pro page instead of a dead checkout. */
export const PRO_CHECKOUT_URL = "";

/** The path the site lives under, ending in "/" ("/" on its own domain). */
export const BASE = new URL(SITE_URL).pathname;
