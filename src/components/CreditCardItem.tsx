import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, Alert, StyleSheet } from 'react-native';
import { CreditCard } from '../utils/types';
import { formatMoney } from '../utils/formatMoney';
import { Colors } from '../utils/colors';

interface CreditCardItemProps {
  card: CreditCard;
  checkingBalance: number;
  onUpdateBalance: (id: string, balance: number) => void;
  onRemove: (id: string) => void;
}

export function CreditCardItem({
  card,
  checkingBalance,
  onUpdateBalance,
  onRemove,
}: CreditCardItemProps) {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  const pct =
    checkingBalance > 0
      ? Math.min(100, (card.balance / checkingBalance) * 100)
      : 100;

  const barColor = pct > 80 ? Colors.red : pct > 50 ? Colors.amber : Colors.green;

  function handleSave() {
    const newBal = parseFloat(editValue);
    if (!isNaN(newBal)) {
      onUpdateBalance(card.id, newBal);
    }
    setEditing(false);
    setEditValue('');
  }

  function handleRemove() {
    Alert.alert('Remove Card', `Remove ${card.name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => onRemove(card.id) },
    ]);
  }

  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.topLeft}>
          <Text style={styles.name}>{card.name}</Text>
          <Text style={styles.minPayment}>Min payment: {formatMoney(card.minPayment)}</Text>
        </View>
        <TouchableOpacity onPress={handleRemove} style={styles.removeBtn}>
          <Text style={styles.removeText}>x</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.balanceRow}>
        {editing ? (
          <View style={styles.editRow}>
            <TextInput
              style={styles.editInput}
              value={editValue}
              onChangeText={setEditValue}
              keyboardType="decimal-pad"
              autoFocus
              placeholder={card.balance.toString()}
              placeholderTextColor={Colors.textDim}
            />
            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.cancelEditBtn}
              onPress={() => {
                setEditing(false);
                setEditValue('');
              }}
            >
              <Text style={styles.cancelEditText}>X</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => {
              setEditing(true);
              setEditValue(card.balance.toString());
            }}
          >
            <Text style={styles.balance}>{formatMoney(card.balance)}</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: barColor }]} />
      </View>
      <Text style={styles.barLabel}>{pct.toFixed(0)}% of checking</Text>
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
  minPayment: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 2,
  },
  removeBtn: {
    padding: 4,
  },
  removeText: {
    color: Colors.textDim,
    fontSize: 20,
    lineHeight: 22,
  },
  balanceRow: {
    marginTop: 10,
  },
  balance: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.amber,
  },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  editInput: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    borderRadius: 8,
    padding: 8,
    color: Colors.textPrimary,
    fontSize: 15,
    width: 120,
  },
  saveBtn: {
    backgroundColor: Colors.blueDark,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  saveBtnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
  cancelEditBtn: {
    borderWidth: 1,
    borderColor: Colors.borderLight,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  cancelEditText: {
    color: Colors.textSecondary,
    fontSize: 13,
  },
  barTrack: {
    height: 6,
    backgroundColor: Colors.background,
    borderRadius: 3,
    marginTop: 10,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 3,
  },
  barLabel: {
    fontSize: 11,
    color: Colors.textDim,
    marginTop: 4,
    textAlign: 'right',
  },
});
