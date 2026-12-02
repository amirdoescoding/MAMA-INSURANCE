// Funnel events, one place. Umami Cloud (free Hobby plan, no cookies, so no cookie banner for analytics).
// The script tag lives in Base.astro and loads only when PUBLIC_UMAMI_ID is set; otherwise events go to the console.
export type FunnelEvent =
  | 'guide_view'
  | 'guide_last_step'
  | 'resolved_tap'
  | 'quote_click'
  | 'consent_given'
  | 'guide_feedback'
  | 'search';

type Props = Record<string, string | number | boolean>;
declare global {
  interface Window { umami?: { track: (event: string, data?: Props) => void } }
}

export function track(event: FunnelEvent, props: Props = {}): void {
  const data = { lang: document.documentElement.lang, ...props };
  if (window.umami) window.umami.track(event, data);
  else if (document.querySelector('script[data-website-id]')) addEventListener('load', () => window.umami?.track(event, data), { once: true });
  else console.info('[track]', event, data);
}
