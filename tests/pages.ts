// Every public route the site should serve. Keep in sync when adding pages;
// the link-crawl spec fails if it finds an internal link that isn't listed here.
export const pages = [
  { path: '/', h1: /bugs that hide/i },
  { path: '/work', h1: /projects & case studies/i },
  { path: '/work/payments-wallet', h1: /ZonePay/ },
  { path: '/work/cardless-banking-e2e', h1: /banking platform/i },
  { path: '/work/legal-workflow-platform', h1: /legal workflow/i },
  { path: '/about', h1: /quality is a habit/i },
  { path: '/mentoring', h1: /job-ready/i },
  { path: '/cv', h1: /my cv/i },
] as const;

// Real client names must never appear on the public site.
// Zone is named with permission; these clients stay anonymous.
export const forbiddenClientNames = ['Firmly', 'Cleon', 'CSL', 'Homemade'];
