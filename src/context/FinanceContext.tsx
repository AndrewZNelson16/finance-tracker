import React, { createContext, useContext, useReducer, useEffect, useRef, useState } from 'react';
import { FinanceData, CreditCard, Transaction, RecurringBill, Account } from '../utils/types';
import { createDataProvider } from '../services/PlaidDataProvider';
import { generateId } from '../utils/formatMoney';

export type Action =
  | { type: 'LOAD_DATA'; payload: FinanceData }
  | { type: 'SET_CHECKING'; payload: { accountId: string; balance: number } }
  | { type: 'ADD_ACCOUNT'; payload: Omit<Account, 'id'> }
  | { type: 'REMOVE_ACCOUNT'; payload: string }
  | { type: 'ADD_CARD'; payload: Omit<CreditCard, 'id'> }
  | { type: 'REMOVE_CARD'; payload: string }
  | { type: 'UPDATE_CARD'; payload: { id: string; balance: number } }
  | { type: 'ADD_TRANSACTION'; payload: { amount: number; note: string; type: Transaction['type']; relatedCardId?: string } }
  | { type: 'MAKE_PAYMENT'; payload: { cardId: string; amount: number } }
  | { type: 'ADD_BILL'; payload: Omit<RecurringBill, 'id' | 'isPaidThisPeriod' | 'lastPaidDate'> }
  | { type: 'REMOVE_BILL'; payload: string }
  | { type: 'MARK_BILL_PAID'; payload: string }
  | { type: 'RESET_BILLS_FOR_PERIOD' }
  | { type: 'RESET_ALL' };

const defaultData: FinanceData = {
  accounts: [],
  creditCards: [],
  transactions: [],
  recurringBills: [],
};

function financeReducer(state: FinanceData, action: Action): FinanceData {
  switch (action.type) {
    case 'LOAD_DATA':
      return action.payload;

    case 'SET_CHECKING':
      return {
        ...state,
        accounts: state.accounts.map((a) =>
          a.id === action.payload.accountId
            ? { ...a, balance: action.payload.balance }
            : a
        ),
      };

    case 'ADD_ACCOUNT':
      return {
        ...state,
        accounts: [...state.accounts, { ...action.payload, id: generateId() }],
      };

    case 'REMOVE_ACCOUNT':
      return {
        ...state,
        accounts: state.accounts.filter((a) => a.id !== action.payload),
      };

    case 'ADD_CARD':
      return {
        ...state,
        creditCards: [...state.creditCards, { ...action.payload, id: generateId() }],
      };

    case 'REMOVE_CARD':
      return {
        ...state,
        creditCards: state.creditCards.filter((c) => c.id !== action.payload),
      };

    case 'UPDATE_CARD':
      return {
        ...state,
        creditCards: state.creditCards.map((c) =>
          c.id === action.payload.id ? { ...c, balance: action.payload.balance } : c
        ),
      };

    case 'ADD_TRANSACTION': {
      const tx: Transaction = {
        id: generateId(),
        amount:
          action.payload.type === 'deposit'
            ? Math.abs(action.payload.amount)
            : -Math.abs(action.payload.amount),
        note: action.payload.note,
        date: new Date().toISOString(),
        type: action.payload.type,
        relatedCardId: action.payload.relatedCardId,
      };
      const primaryAccount = state.accounts.find((a) => a.type === 'checking');
      return {
        ...state,
        accounts: state.accounts.map((a) =>
          a.id === primaryAccount?.id
            ? { ...a, balance: a.balance + tx.amount }
            : a
        ),
        transactions: [tx, ...state.transactions].slice(0, 100),
      };
    }

    case 'MAKE_PAYMENT': {
      const card = state.creditCards.find((c) => c.id === action.payload.cardId);
      if (!card) return state;
      const actualAmt = Math.min(action.payload.amount, card.balance);
      const tx: Transaction = {
        id: generateId(),
        amount: -actualAmt,
        note: `Payment to ${card.name}`,
        date: new Date().toISOString(),
        type: 'payment',
        relatedCardId: card.id,
      };
      const primaryAccount = state.accounts.find((a) => a.type === 'checking');
      return {
        ...state,
        accounts: state.accounts.map((a) =>
          a.id === primaryAccount?.id
            ? { ...a, balance: a.balance - actualAmt }
            : a
        ),
        creditCards: state.creditCards.map((c) =>
          c.id === action.payload.cardId
            ? { ...c, balance: Math.max(0, c.balance - actualAmt) }
            : c
        ),
        transactions: [tx, ...state.transactions].slice(0, 100),
      };
    }

    case 'ADD_BILL':
      return {
        ...state,
        recurringBills: [
          ...state.recurringBills,
          {
            ...action.payload,
            id: generateId(),
            isPaidThisPeriod: false,
            lastPaidDate: null,
          },
        ],
      };

    case 'REMOVE_BILL':
      return {
        ...state,
        recurringBills: state.recurringBills.filter((b) => b.id !== action.payload),
      };

    case 'MARK_BILL_PAID': {
      const bill = state.recurringBills.find((b) => b.id === action.payload);
      if (!bill || bill.isPaidThisPeriod) return state;
      const tx: Transaction = {
        id: generateId(),
        amount: -bill.amount,
        note: `Bill: ${bill.name}`,
        date: new Date().toISOString(),
        type: 'bill_payment',
        relatedBillId: bill.id,
      };
      const primaryAccount = state.accounts.find((a) => a.type === 'checking');
      return {
        ...state,
        accounts: state.accounts.map((a) =>
          a.id === primaryAccount?.id
            ? { ...a, balance: a.balance - bill.amount }
            : a
        ),
        recurringBills: state.recurringBills.map((b) =>
          b.id === action.payload
            ? { ...b, isPaidThisPeriod: true, lastPaidDate: new Date().toISOString() }
            : b
        ),
        transactions: [tx, ...state.transactions].slice(0, 100),
      };
    }

    case 'RESET_BILLS_FOR_PERIOD':
      return {
        ...state,
        recurringBills: state.recurringBills.map((b) => ({
          ...b,
          isPaidThisPeriod: false,
        })),
      };

    case 'RESET_ALL':
      return defaultData;

    default:
      return state;
  }
}

interface FinanceContextValue {
  data: FinanceData;
  dispatch: React.Dispatch<Action>;
  isLoaded: boolean;
}

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [data, dispatch] = useReducer(financeReducer, defaultData);
  const [isLoaded, setIsLoaded] = useState(false);
  const dataProvider = useRef(createDataProvider());

  useEffect(() => {
    (async () => {
      const saved = await dataProvider.current.loadData();
      if (saved) {
        dispatch({ type: 'LOAD_DATA', payload: saved });
      }
      setIsLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    dataProvider.current.saveData(data);
  }, [data, isLoaded]);

  return (
    <FinanceContext.Provider value={{ data, dispatch, isLoaded }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) throw new Error('useFinance must be used within FinanceProvider');
  return ctx;
}
