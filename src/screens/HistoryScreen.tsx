import { TxnItem } from '../components/TxnItem';
import type { Contact, Transaction } from '../types';

type HistoryScreenProps = {
  transactions: Transaction[];
  contactsById: Record<string, Contact>;
};

export function HistoryScreen({ transactions, contactsById }: HistoryScreenProps) {
  return (
    <section>
      <h1>Transaction History</h1>
      <ul style={{ margin: 0, padding: 0 }}>
        {transactions.map((txn) => (
          <TxnItem key={txn.id} txn={txn} contact={contactsById[txn.contactId]} />
        ))}
      </ul>
    </section>
  );
}
