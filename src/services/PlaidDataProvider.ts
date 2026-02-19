import { DataProvider } from './DataProvider';
import { FinanceData, Account, CreditCard, Transaction } from '../utils/types';
import { LocalDataProvider } from './LocalDataProvider';

// Stub for future Plaid integration.
//
// When implementing Plaid:
// 1. npm install react-native-plaid-link-sdk
// 2. Set up Plaid Link flow to get a public_token
// 3. Exchange public_token for access_token on your backend
// 4. Use access_token to fetch accounts, balances, transactions
//
// Plaid provides READ access to real bank data.
// Local storage still holds recurring bills and manual overrides.

export class PlaidDataProvider implements DataProvider {
  readonly source = 'plaid' as const;
  private local = new LocalDataProvider();

  async loadData(): Promise<FinanceData | null> {
    // In production: merge Plaid-fetched data with local data
    return this.local.loadData();
  }

  async saveData(data: FinanceData): Promise<void> {
    return this.local.saveData(data);
  }

  async fetchAccounts(): Promise<Account[]> {
    throw new Error('Plaid integration not yet implemented');
  }

  async fetchCreditCards(): Promise<CreditCard[]> {
    throw new Error('Plaid integration not yet implemented');
  }

  async fetchTransactions(_limit = 50): Promise<Transaction[]> {
    throw new Error('Plaid integration not yet implemented');
  }
}

export function createDataProvider(): DataProvider {
  // When Plaid is ready, check a config flag:
  // if (config.usePlaid) return new PlaidDataProvider();
  return new LocalDataProvider();
}
