import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import contactsData from './mocks/contacts.json';
import transactionsData from './mocks/transactions.json';
import { ConfirmPaymentScreen } from './screens/ConfirmPaymentScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { HomeScreen } from './screens/HomeScreen';
import { PaymentStatusScreen } from './screens/PaymentStatusScreen';
import { SendMoneyScreen } from './screens/SendMoneyScreen';
import type { Contact, DraftPayment, Transaction, TransactionStatus } from './types';

const contacts = contactsData as Contact[];
const initialTransactions = transactionsData as Transaction[];

function AppRoutes() {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [status, setStatus] = useState<TransactionStatus>('pending');
  const [draft, setDraft] = useState<DraftPayment>({
    contactId: '',
    amount: 0,
    note: '',
    pin: '',
  });

  const contactsById = useMemo(
    () => Object.fromEntries(contacts.map((contact) => [contact.id, contact])),
    [],
  );

  const handleConfirm = () => {
    const nextStatus: TransactionStatus = draft.pin === '0000' ? 'failed' : 'success';
    const newTxn: Transaction = {
      id: `local-${Date.now()}`,
      contactId: draft.contactId,
      amount: draft.amount,
      note: draft.note || 'No note',
      status: nextStatus,
      date: new Date().toISOString(),
    };

    setTransactions((prev) => [newTxn, ...prev]);
    setStatus(nextStatus);
    navigate('/status');
  };

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', margin: '24px auto', maxWidth: 480 }}>
      <Routes>
        <Route
          path="/"
          element={<HomeScreen onSendMoney={() => navigate('/send')} onViewHistory={() => navigate('/history')} />}
        />
        <Route
          path="/send"
          element={
            <SendMoneyScreen
              contacts={contacts}
              draft={draft}
              onDraftChange={setDraft}
              onContinue={() => navigate('/confirm')}
            />
          }
        />
        <Route
          path="/confirm"
          element={
            <ConfirmPaymentScreen
              draft={draft}
              contact={contactsById[draft.contactId]}
              onPinChange={(pin) => setDraft((prev) => ({ ...prev, pin }))}
              onConfirm={handleConfirm}
            />
          }
        />
        <Route
          path="/status"
          element={
            <PaymentStatusScreen
              status={status}
              amount={draft.amount}
              contact={contactsById[draft.contactId]}
              onDone={() => {
                setDraft({ contactId: '', amount: 0, note: '', pin: '' });
                navigate('/');
              }}
            />
          }
        />
        <Route path="/history" element={<HistoryScreen transactions={transactions} contactsById={contactsById} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </main>
  );
}

export default AppRoutes;
