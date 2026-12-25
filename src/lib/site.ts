// Shared settings and helpers.

export const preview = import.meta.env.PREVIEW === '1' || process.env.PREVIEW === '1';

// Links between pages. On the live site: /webos/. In the offline preview: ./webos.html
export function href(slug: string) {
  if (preview) return slug === '' ? './index.html' : `./${slug}.html`;
  return slug === '' ? '/' : `/${slug}/`;
}

export const contact = {
  // Not linked anywhere right now; kept for the consulting site
  booking: 'https://calendly.com/pragmattic/30-minute-pragmattic-design-consultation',
  email: 'matt@bepragmattic.com',
  linkedin: 'https://www.linkedin.com/in/matthewebeebe/',
  writing: 'https://myearsring.substack.com',
};
