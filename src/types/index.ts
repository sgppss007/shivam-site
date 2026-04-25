export type Contact = {
  id: string;
  name: string;
  phone: string;
  avatar: string;
};

export type TransactionStatus = 'success' | 'failed' | 'pending';

export type Transaction = {
  id: string;
  contactId: string;
  amount: number;
  note: string;
  date: string;
  status: TransactionStatus;
};

export type DraftPayment = {
  contactId: string;
  amount: number;
  note: string;
  pin: string;
};
