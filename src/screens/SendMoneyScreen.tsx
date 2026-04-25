import { AmountInput } from '../components/AmountInput';
import type { Contact, DraftPayment } from '../types';

type SendMoneyScreenProps = {
  contacts: Contact[];
  draft: DraftPayment;
  onDraftChange: (next: DraftPayment) => void;
  onContinue: () => void;
};

export function SendMoneyScreen({ contacts, draft, onDraftChange, onContinue }: SendMoneyScreenProps) {
  return (
    <section>
      <h1>Send Money</h1>
      <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
        <label>
          Contact
          <select
            value={draft.contactId}
            onChange={(e) => onDraftChange({ ...draft, contactId: e.target.value })}
            style={{ display: 'block', width: '100%', padding: 10, marginTop: 6 }}
          >
            <option value="">Select contact</option>
            {contacts.map((contact) => (
              <option key={contact.id} value={contact.id}>
                {contact.name}
              </option>
            ))}
          </select>
        </label>

        <AmountInput value={draft.amount} onChange={(amount) => onDraftChange({ ...draft, amount })} />

        <label>
          Note
          <input
            value={draft.note}
            onChange={(e) => onDraftChange({ ...draft, note: e.target.value })}
            placeholder="What is this for?"
            style={{ display: 'block', width: '100%', padding: 10, marginTop: 6 }}
          />
        </label>

        <button
          type="button"
          onClick={onContinue}
          disabled={!draft.contactId || draft.amount <= 0}
          style={{ padding: 10, borderRadius: 8 }}
        >
          Continue
        </button>
      </div>
    </section>
  );
}
