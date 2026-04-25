import type { Contact, Transaction } from '../types';

type TxnItemProps = {
  txn: Transaction;
  contact?: Contact;
};

const statusColor: Record<Transaction['status'], string> = {
  success: '#1f8a3d',
  pending: '#a37300',
  failed: '#b42318',
};

export function TxnItem({ txn, contact }: TxnItemProps) {
  return (
    <li
      style={{
        listStyle: 'none',
        border: '1px solid #e8e8e8',
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <strong>{contact?.name ?? 'Unknown contact'}</strong>
        <p style={{ margin: '4px 0', color: '#666' }}>{txn.note}</p>
        <small>{new Date(txn.date).toLocaleString()}</small>
      </div>
      <div style={{ textAlign: 'right' }}>
        <strong>${txn.amount.toFixed(2)}</strong>
        <p style={{ margin: '4px 0', color: statusColor[txn.status], textTransform: 'capitalize' }}>
          {txn.status}
        </p>
      </div>
    </li>
  );
}
