// Single source of truth for the routes the build prerenders and lists in
// sitemap.xml. Keep SITE_ORIGIN in sync with config/site.ts.
export const SITE_ORIGIN = 'https://www.humanbased.org';

// Routes rendered to static HTML by scripts/prerender.mjs, with sitemap priority.
export const ROUTE_ENTRIES = [
  { path: '/', priority: 1.0 },
  { path: '/about', priority: 0.8 },
  { path: '/services', priority: 0.8 },
  { path: '/process', priority: 0.7 },
  { path: '/products', priority: 0.9 },
  { path: '/purposebased', priority: 0.9 },
  { path: '/purposebased/story', priority: 0.7 },
  { path: '/purposebased/how-it-works', priority: 0.8 },
  { path: '/purposebased/manual', priority: 0.8 },
  { path: '/purposebased/test', priority: 0.8 },
  { path: '/purposebased/values-test', priority: 0.8 },
  { path: '/purposebased/test/clarifier', priority: 0.6 },
  { path: '/purposebased/test/seeker', priority: 0.6 },
  { path: '/purposebased/test/maker', priority: 0.6 },
  { path: '/purposebased/test/fixer', priority: 0.6 },
  { path: '/purposebased/test/keeper', priority: 0.6 },
  { path: '/purposebased/test/connector', priority: 0.6 },
  { path: '/purposebased/test/lightkeeper', priority: 0.6 },
  { path: '/purposebased/test/pathmaker', priority: 0.6 },
  { path: '/purposebased/test/inventor', priority: 0.6 },
  { path: '/purposebased/test/architect', priority: 0.6 },
  { path: '/purposebased/test/storyteller', priority: 0.6 },
  { path: '/purposebased/library', priority: 0.7 },
  { path: '/purposebased/library/ikigai', priority: 0.6 },
  { path: '/purposebased/library/dharma', priority: 0.6 },
  { path: '/purposebased/library/thelema', priority: 0.6 },
  { path: '/purposebased/library/tao', priority: 0.6 },
  { path: '/purposebased/library/eudaimonia', priority: 0.6 },
  { path: '/purposebased/library/magnum-opus', priority: 0.6 },
  { path: '/purposebased/library/logotherapy', priority: 0.6 },
  { path: '/purposebased/library/know-thyself', priority: 0.6 },
  { path: '/purposebased/library/anamnesis', priority: 0.6 },
  { path: '/purposebased/library/exile-and-return', priority: 0.6 },
  // Articles (content/pbArticles.ts). Add each new article's slug here.
  { path: '/purposebased/articles', priority: 0.8 },
  { path: '/purposebased/articles/what-is-my-purpose', priority: 0.8 },
  { path: '/purposebased/articles/how-to-find-yourself', priority: 0.8 },
  { path: '/purposebased/articles/how-to-know-what-career-is-right-for-you', priority: 0.8 },
  { path: '/purposebased/articles/feeling-lost-in-life', priority: 0.8 },
  { path: '/purposebased/articles/quarter-life-crisis', priority: 0.8 },
  { path: '/purposebased/articles/ikigai', priority: 0.8 },
  { path: '/purposebased/articles/i-have-no-passion', priority: 0.8 },
  { path: '/purposebased/articles/jobs-that-help-people', priority: 0.8 },
  { path: '/purposebased/articles/self-discovery', priority: 0.8 },
  { path: '/purposebased/articles/jobs-that-hold-up-against-ai', priority: 0.8 },
  { path: '/purposebased/articles/what-am-i-good-at', priority: 0.8 },
  { path: '/purposebased/articles/what-do-i-do-with-my-life', priority: 0.8 },
  { path: '/purposebased/articles/purpose-in-this-day-and-age', priority: 0.8 },
  { path: '/purposebased/articles/what-following-your-purpose-does-for-you', priority: 0.8 },
  { path: '/purposebased/articles/living-on-purpose-not-by-chance', priority: 0.8 },
  { path: '/purposebased/articles/what-high-achievers-and-philosophers-say-about-purpose', priority: 0.8 },
  { path: '/purposebased/articles/people-who-work-for-purpose-change-the-world', priority: 0.8 },
  { path: '/purposebased/articles/why-success-doesnt-feel-like-enough', priority: 0.8 },
  { path: '/purposebased/articles/meaningful-work-how-to-find-it', priority: 0.8 },
  { path: '/purposebased/articles/purposeful-individuals-purposeful-humanity', priority: 0.8 },
  { path: '/purposebased/articles/how-to-write-a-purpose-statement', priority: 0.8 },
  { path: '/purposebased/articles/what-is-generativity-and-legacy', priority: 0.8 },
  { path: '/purposebased/articles/what-is-purpose-research-definition', priority: 0.8 },
  { path: '/purposebased/articles/magic-wand-exercise-for-purpose', priority: 0.8 },
  { path: '/purposebased/partners', priority: 0.7 },
  { path: '/apps/basedtalk/privacy', priority: 0.5 },
  { path: '/apps/basedtalk/terms', priority: 0.5 },
  { path: '/apps/basedtalk/delete-account', priority: 0.4 },
  { path: '/apps/basedtalk/delete-data', priority: 0.4 },
  { path: '/apps/purposebased/privacy', priority: 0.5 },
  { path: '/apps/purposebased/terms', priority: 0.5 },
  { path: '/apps/purposebased/support', priority: 0.5 },
  { path: '/apps/purposebased/delete-account', priority: 0.4 },
  { path: '/apps/purposebased/delete-data', priority: 0.4 },
  { path: '/legal', priority: 0.3 },
  { path: '/privacy', priority: 0.3 },
];

// Library detail pages: prerendered, indexable and listed in the sitemap.
export const LIBRARY_SLUGS = [
  'ikigai', 'dharma', 'thelema', 'tao', 'eudaimonia', 'magnum-opus', 'logotherapy',
  'know-thyself', 'anamnesis', 'exile-and-return',
];
export const LIBRARY_ROUTES = LIBRARY_SLUGS.map((slug) => '/purposebased/library/' + slug);

// Prerendered but kept out of the sitemap (noindex): the ad landing page, and the
// (nothing else right now).
export const UNLISTED_ROUTES = ['/purposebased/get', '/pt/purposebased/get', '/purposebased/interest-test'];

export const ROUTES = [...ROUTE_ENTRIES.map((r) => r.path), ...LIBRARY_ROUTES, ...UNLISTED_ROUTES];

// In the sitemap but not prerendered: /apps/basedtalk is proxied to the
// BasedTalk website project via a vercel.json rewrite.
export const EXTERNAL_SITEMAP_ENTRIES = [
  { path: '/apps/basedtalk', priority: 0.9 },
];

// Any path with no route: rendered by the SPA's catch-all and written to dist/404.html.
export const NOT_FOUND_ROUTE = '/__not-found__';
