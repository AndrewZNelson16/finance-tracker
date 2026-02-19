export interface CreditCard {
  id: string;
  name: string;
  balance: number;
  minPayment: number;
  lastFour?: string;
  institutionId?: string;
}

export interface Transaction {
  id: string;
  amount: number;
  note: string;
  date: string;
  type: 'deposit' | 'withdrawal' | 'payment' | 'bill_payment';
  relatedCardId?: string;
  relatedBillId?: string;
}

export interface RecurringBill {
  id: string;
  name: string;
  amount: number;
  frequency: 'monthly' | 'biweekly' | 'weekly';
  dueDay: number;
  category: string;
  isPaidThisPeriod: boolean;
  lastPaidDate: string | null;
  autoPay: boolean;
}

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings';
  balance: number;
  institutionName?: string;
  source: 'manual' | 'plaid';
  plaidAccountId?: string;
}

export interface FinanceData {
  accounts: Account[];
  creditCards: CreditCard[];
  transactions: Transaction[];
  recurringBills: RecurringBill[];
}

export interface BalanceSummary {
  bankBalance: number;
  totalCreditCardDebt: number;
  totalMinPayments: number;
  totalUnpaidBills: number;
  trueAvailable: number;
  afterMinPayments: number;
}
