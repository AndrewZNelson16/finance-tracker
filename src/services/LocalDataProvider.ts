import AsyncStorage from '@react-native-async-storage/async-storage';
import { DataProvider } from './DataProvider';
import { FinanceData } from '../utils/types';

const STORAGE_KEY = 'finance-tracker-data';

export class LocalDataProvider implements DataProvider {
  readonly source = 'manual' as const;

  async loadData(): Promise<FinanceData | null> {
    try {
      const json = await AsyncStorage.getItem(STORAGE_KEY);
      if (json) {
        return JSON.parse(json);
      }
      return null;
    } catch {
      return null;
    }
  }

  async saveData(data: FinanceData): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
}
