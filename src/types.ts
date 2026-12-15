export interface CategoryItem {
  id: string;
  symbol: string;
  title: string;
  description: string;
  herbs: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const HOTMART_CHECKOUT_URL = "https://pay.hotmart.com/D107568925I?checkoutMode=10";

/** Forward utm_* campaign tracking from the landing URL into the checkout. */
export function checkoutUrlWithTracking(): string {
  if (typeof window === "undefined") return HOTMART_CHECKOUT_URL;
  const incoming = new URLSearchParams(window.location.search);
  const url = new URL(HOTMART_CHECKOUT_URL);
  incoming.forEach((value, key) => {
    if (key.toLowerCase().startsWith("utm_")) url.searchParams.set(key, value);
  });
  return url.toString();
}
export const DISPLAY_EMAIL = "contact@medizin-der-natur.de";
export const TARGET_EMAIL = "unterstutzung.service@gmail.com";
