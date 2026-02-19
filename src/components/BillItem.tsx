import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { RecurringBill } from '../utils/types';
import { formatMoney } from '../utils/formatMoney';
import { Colors } from '../utils/colors';

interface BillItemProps {
  bill: RecurringBill;
  onMarkPaid: (id: string) => void;
  onRemove: (id: string) => void;
}

export function BillItem({ bill, onMarkPaid, onRemove }: BillItemProps) {
  function handleRemove() {
    Alert.alert('Remove Bill', `Remove ${bill.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => onRemove(bill.id) },
    ]);
  }

  const frequencyLabel =
    bill.frequency === 'monthly'
      ? 'Monthly'
      : bill.frequency === 'biweekly'
      ? 'Bi-weekly'
      : 'Weekly';

  return (
    <View style={[styles.card, bill.isPaidThisPeriod && styles.paidCard]}>
      <View style={styles.top}>
        <View style={styles.topLeft}>
          <Text style={styles.name}>{bill.name}</Text>
          <Text style={styles.detail}>
            {frequencyLabel} - Due day {bill.dueDay}
          </Text>
          {bill.category ? <Text style={styles.category}>{bill.category}</Text> : null}
        </View>
        <TouchableOpacity onPress={handleRemove} style={styles.removeBtn}>
          <Text style={styles.removeText}>x</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bottom}>
        <Text style={[styles.amount, bill.isPaidThisPeriod && styles.paidAmount]}>
          {formatMoney(bill.amount)}
        </Text>
        {bill.isPaidThisPeriod ? (
          <View style={styles.paidBadge}>
            <Text style={styles.paidBadgeText}>Paid</Text>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.payBtn}
            onPress={() => onMarkPaid(bill.id)}
          >
            <Text style={styles.payBtnText}>Mark Paid</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.cardBackground,
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 10,
  },
  paidCard: {
    opacity: 0.6,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  topLeft: {
    flex: 1,
  },
  name: {
    fontWeight: '700',
    fontSize: 16,
    color: Colors.textPrimary,
  },
  detail: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  category: {
    fontSize: 11,
    color: Colors.purple,
    marginTop: 4,
  },
  removeBtn: {
    padding: 4,
  },
  removeText: {
    color: Colors.textDim,
    fontSize: 20,
    lineHeight: 22,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  amount: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.orange,
  },
  paidAmount: {
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  payBtn: {
    backgroundColor: Colors.greenDark,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  payBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  paidBadge: {
    backgroundColor: Colors.green,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    opacity: 1,
  },
  paidBadgeText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
});
