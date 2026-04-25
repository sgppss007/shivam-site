import type { JSX } from 'react';
import { useNavigate } from 'react-router-dom';

import { trackEvent } from '../analytics/events';
import { features } from '../config/features';

type HomeCard = {
  enabled: boolean;
  title: string;
  description: string;
  route: string;
  analyticsEvent: 'home_recharge_tap' | 'home_billpay_tap' | 'home_rewards_tap';
};

const HOME_CARDS: HomeCard[] = [
  {
    enabled: features.enableRecharge,
    title: 'Recharge',
    description: 'Top up your account quickly (placeholder).',
    route: '/recharge',
    analyticsEvent: 'home_recharge_tap',
  },
  {
    enabled: features.enableBillPay,
    title: 'Bill Pay',
    description: 'Pay recurring bills in one place (placeholder).',
    route: '/billpay',
    analyticsEvent: 'home_billpay_tap',
  },
  {
    enabled: features.enableRewards,
    title: 'Rewards',
    description: 'Explore offers and loyalty benefits (placeholder).',
    route: '/rewards',
    analyticsEvent: 'home_rewards_tap',
  },
];

export function HomeScreen(): JSX.Element {
  const navigate = useNavigate();

  return (
    <main>
      <h1>Home</h1>
      <section aria-label="Feature shortcuts" style={{ display: 'grid', gap: 12 }}>
        {HOME_CARDS.filter((card) => card.enabled).map((card) => (
          <button
            key={card.title}
            type="button"
            onClick={() => {
              trackEvent(card.analyticsEvent);
              navigate(card.route);
            }}
            style={{
              textAlign: 'left',
              padding: 12,
              borderRadius: 8,
              border: '1px solid #ddd',
              background: '#fff',
              cursor: 'pointer',
            }}
          >
            <strong>{card.title}</strong>
            <p style={{ marginBottom: 0 }}>{card.description}</p>
          </button>
        ))}
      </section>
    </main>
  );
}
