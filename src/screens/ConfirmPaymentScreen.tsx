import { PinPadMock } from '../components/PinPadMock';
import type { Contact, DraftPayment } from '../types';

type ConfirmPaymentScreenProps = {
  draft: DraftPayment;
  contact?: Contact;
  onPinChange: (pin: string) => void;
  onConfirm: () => void;
};

export function ConfirmPaymentScreen({ draft, contact, onPinChange, onConfirm }: ConfirmPaymentScreenProps) {
  return (
    <section>
      <h1>Confirm Payment</h1>
      <p>
        Sending <strong>${draft.amount.toFixed(2)}</strong> to <strong>{contact?.name ?? 'Unknown'}</strong>
      </p>
      {draft.note && <p>Note: {draft.note}</p>}

      <PinPadMock value={draft.pin} onChange={onPinChange} />

      <button
        type="button"
        onClick={onConfirm}
        disabled={draft.pin.length < 4}
        style={{ marginTop: 16, padding: 10, borderRadius: 8 }}
      >
        Confirm Payment
      </button>
    </section>
  );
}
