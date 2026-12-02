// JSON-LD helpers shared by the views. Base.astro wraps them in one @graph. Spec: docs/mamawiki/sitemap.md §4.
import logo from '../assets/mamawiki-logo-orange.png';

type Node = Record<string, unknown>;

export const org = (site: URL): Node => ({
  '@type': 'Organization',
  '@id': 'https://www.mamainsurance.it/#org',
  name: 'Mama Insurance',
  legalName: 'Tomorrow Labs S.r.l.',
  url: 'https://www.mamainsurance.it',
  logo: new URL(logo.src, site).href,
});

export const breadcrumb = (site: URL, items: { name: string; url: string }[]): Node => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name, item: new URL(x.url, site).href })),
});
