import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Transaction } from '../utils/types';
import { formatMoney } from '../utils/formatMoney';
import { Colors } from '../utils/colors';

interface TransactionItemProps {
  transaction: Transaction;
}

const typeColors: Record<Transaction['type'], string> = {
  deposit: Colors.green,
  withdrawal: Colors.red,
  payment: Colors.purple,
  bill_payment: Colors.orange,
};

export function TransactionItem({ transaction }: TransactionItemProps) {
  const color = typeColors[transaction.type];
  const dateStr = new Date(transaction.date).toLocaleDateString();

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <Text style={styles.note}>{transaction.note}</Text>
        <Text style={styles.date}>{dateStr}</Text>
      </View>
      <Text style={[styles.amount, { color }]}>
        {transaction.amount > 0 ? '+' : ''}
        {formatMoney(transaction.amount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: Colors.cardBackground,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 2,
  },
  left: {
    flex: 1,
    marginRight: 12,
  },
  note: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  date: {
    fontSize: 11,
    color: Colors.textDim,
    marginTop: 2,
  },
  amount: {
    fontSize: 16,
    fontWeight: '700',
  },
});
