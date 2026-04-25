import type { ReactNode } from 'react';

type ActionCardProps = {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  onClick: () => void;
};

export function ActionCard({ title, subtitle, icon, onClick }: ActionCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%',
        textAlign: 'left',
        border: '1px solid #d9d9d9',
        borderRadius: 12,
        padding: 16,
        background: '#fff',
        cursor: 'pointer',
        display: 'flex',
        gap: 12,
        alignItems: 'center',
      }}
    >
      <span>{icon ?? '💸'}</span>
      <span>
        <strong>{title}</strong>
        {subtitle && <p style={{ margin: '4px 0 0', color: '#666' }}>{subtitle}</p>}
      </span>
    </button>
  );
}
