import type { Contact, TransactionStatus } from '../types';

type PaymentStatusScreenProps = {
  status: TransactionStatus;
  amount: number;
  contact?: Contact;
  onDone: () => void;
};

const statusEmoji: Record<TransactionStatus, string> = {
  success: '✅',
  pending: '⏳',
  failed: '❌',
};

export function PaymentStatusScreen({ status, amount, contact, onDone }: PaymentStatusScreenProps) {
  return (
    <section>
      <h1>Payment Status</h1>
      <p style={{ fontSize: 24 }}>{statusEmoji[status]}</p>
      <p style={{ textTransform: 'capitalize' }}>
        Payment {status}: ${amount.toFixed(2)} to {contact?.name ?? 'Unknown'}
      </p>
      <button type="button" onClick={onDone} style={{ padding: 10, borderRadius: 8 }}>
        Done
      </button>
    </section>
  );
}
