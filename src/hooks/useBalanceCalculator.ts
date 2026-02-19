import { useMemo } from 'react';
import { FinanceData, BalanceSummary } from '../utils/types';

export function useBalanceCalculator(data: FinanceData): BalanceSummary {
  return useMemo(() => {
    const bankBalance = data.accounts.reduce((sum, a) => sum + a.balance, 0);

    const totalCreditCardDebt = data.creditCards.reduce(
      (sum, c) => sum + c.balance,
      0
    );

    const totalMinPayments = data.creditCards.reduce(
      (sum, c) => sum + c.minPayment,
      0
    );

    const totalUnpaidBills = data.recurringBills
      .filter((bill) => !bill.isPaidThisPeriod)
      .reduce((sum, b) => sum + b.amount, 0);

    // THE KEY CALCULATION:
    // True available = what you have minus everything you owe
    const trueAvailable = bankBalance - totalCreditCardDebt - totalUnpaidBills;

    // After just minimum payments (less aggressive view)
    const afterMinPayments = bankBalance - totalMinPayments - totalUnpaidBills;

    return {
      bankBalance,
      totalCreditCardDebt,
      totalMinPayments,
      totalUnpaidBills,
      trueAvailable,
      afterMinPayments,
    };
  }, [data]);
}
