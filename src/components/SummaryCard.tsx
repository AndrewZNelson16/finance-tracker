import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../utils/colors';

interface SummaryCardProps {
  label: string;
  value: string;
  valueColor: string;
  borderColor: string;
}

export function SummaryCard({ label, value, valueColor, borderColor }: SummaryCardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: borderColor, borderLeftWidth: 3 }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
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
    flex: 1,
  },
  label: {
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    color: Colors.textMuted,
    marginBottom: 6,
    fontWeight: '600',
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
});
