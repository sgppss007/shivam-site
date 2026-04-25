export type AnalyticsEventName =
  | 'home_recharge_tap'
  | 'home_billpay_tap'
  | 'home_rewards_tap';

export function trackEvent(eventName: AnalyticsEventName): void {
  // Placeholder for real analytics integration (Segment, GA4, etc.)
  // eslint-disable-next-line no-console
  console.info('[analytics]', eventName);
}
