import React from 'react';
import { TextInput, StyleSheet } from 'react-native';
import { Colors } from '../utils/colors';

interface AmountInputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  autoFocus?: boolean;
}

export function AmountInput({
  value,
  onChangeText,
  placeholder = 'Amount',
  autoFocus = false,
}: AmountInputProps) {
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={Colors.textDim}
      keyboardType="decimal-pad"
      autoFocus={autoFocus}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    width: '100%',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.borderLight,
    backgroundColor: Colors.background,
    color: Colors.textPrimary,
    fontSize: 15,
    marginBottom: 10,
  },
});
