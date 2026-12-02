// Funnel events, one place. PostHog runs cookieless (memory only), so no cookie banner is needed for analytics.
// Without PUBLIC_POSTHOG_KEY (local dev, previews) events go to the console instead.
import posthog from 'posthog-js';

export type FunnelEvent =
  | 'guide_view'
  | 'guide_last_step'
  | 'resolved_tap'
  | 'quote_click'
  | 'consent_given'
  | 'guide_feedback'
  | 'search';

const key = import.meta.env.PUBLIC_POSTHOG_KEY as string | undefined;
let ready = false;

export function initTracking(): void {
  if (ready || !key) return;
  posthog.init(key, {
    api_host: 'https://eu.i.posthog.com',
    persistence: 'memory',
    autocapture: false,
    capture_pageview: true,
  });
  ready = true;
}

export function track(event: FunnelEvent, props: Record<string, string | number | boolean> = {}): void {
  const lang = document.documentElement.lang;
  if (ready) posthog.capture(event, { lang, ...props });
  else console.info('[track]', event, { lang, ...props });
}
