import { ActionCard } from '../components/ActionCard';

type HomeScreenProps = {
  onSendMoney: () => void;
  onViewHistory: () => void;
};

export function HomeScreen({ onSendMoney, onViewHistory }: HomeScreenProps) {
  return (
    <section>
      <h1>Wallet Home</h1>
      <p>Quick actions</p>
      <div style={{ display: 'grid', gap: 12 }}>
        <ActionCard title="Send Money" subtitle="Pay a contact instantly" icon="💳" onClick={onSendMoney} />
        <ActionCard title="History" subtitle="View past transactions" icon="🧾" onClick={onViewHistory} />
      </div>
    </section>
  );
}
