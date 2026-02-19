import { useFinance } from '../context/FinanceContext';
import { useBalanceCalculator } from './useBalanceCalculator';

export function useFinanceData() {
  const { data, dispatch, isLoaded } = useFinance();
  const summary = useBalanceCalculator(data);

  return {
    data,
    dispatch,
    isLoaded,
    summary,
    primaryAccount: data.accounts.find((a) => a.type === 'checking'),
    hasAccounts: data.accounts.length > 0,
  };
}
