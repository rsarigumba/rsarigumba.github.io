export const LANDING_FILTERS = [];

export const LANDING_PAGES = [];

export function getLandingPage(slug) {
  return LANDING_PAGES.find((page) => page.slug === slug) || null;
}
