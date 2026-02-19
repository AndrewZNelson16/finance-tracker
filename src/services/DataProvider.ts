import { FinanceData, Account, CreditCard, Transaction } from '../utils/types';

export interface DataProvider {
  loadData(): Promise<FinanceData | null>;
  saveData(data: FinanceData): Promise<void>;

  // Separated for Plaid — Plaid fetches these directly from the bank
  fetchAccounts?(): Promise<Account[]>;
  fetchCreditCards?(): Promise<CreditCard[]>;
  fetchTransactions?(limit?: number): Promise<Transaction[]>;

  readonly source: 'manual' | 'plaid';
}
