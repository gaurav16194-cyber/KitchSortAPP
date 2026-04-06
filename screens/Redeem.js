import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button, Chip } from 'react-native-paper';

export default function Redeem() {
  const [method, setMethod] = useState<'upi' | 'card'>('upi');
  const [amount, setAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');

  const handleRedeem = async () => {
    try {
      await fetch('http://localhost:4000/wallet/redeem', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'freelancer-1',
          'x-user-role': 'FREELANCER',
        },
        body: JSON.stringify({
          method: method === 'upi' ? 'UPI' : 'CARD',
          amount: Number(amount),
          upiId: method === 'upi' ? upiId : undefined,
          cardNumber: method === 'card' ? cardNumber : undefined,
          cardName: method === 'card' ? cardName : undefined,
        }),
      });
    } catch (e) {
      console.warn('Failed to redeem', e);
    }
  };

  const disableSubmit = !amount || (method === 'upi' && !upiId) || (method === 'card' && (!cardNumber || !cardName));

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Redeem earnings</Text>
      <Text style={styles.subtext}>Payout will be processed from your KitchSort wallet.</Text>

      <View style={styles.methodRow}>
        <Chip
          selected={method === 'upi'}
          onPress={() => setMethod('upi')}
          style={[styles.methodChip, method === 'upi' && styles.methodChipSelected]}
          textStyle={{ color: method === 'upi' ? '#fff' : '#333' }}
        >
          UPI
        </Chip>
        <Chip
          selected={method === 'card'}
          onPress={() => setMethod('card')}
          style={[styles.methodChip, method === 'card' && styles.methodChipSelected]}
          textStyle={{ color: method === 'card' ? '#fff' : '#333' }}
        >
          Card
        </Chip>
      </View>

      <TextInput
        mode="outlined"
        label="Amount to redeem (₹)"
        keyboardType="numeric"
        value={amount}
        onChangeText={setAmount}
        style={styles.input}
      />

      {method === 'upi' ? (
        <TextInput
          mode="outlined"
          label="UPI ID"
          placeholder="yourname@upi"
          value={upiId}
          onChangeText={setUpiId}
          style={styles.input}
        />
      ) : (
        <>
          <TextInput
            mode="outlined"
            label="Card number"
            keyboardType="numeric"
            value={cardNumber}
            onChangeText={setCardNumber}
            style={styles.input}
          />
          <TextInput
            mode="outlined"
            label="Name on card"
            value={cardName}
            onChangeText={setCardName}
            style={styles.input}
          />
        </>
      )}

      <Button
        mode="contained"
        buttonColor="#1A1A1A"
        style={styles.submitButton}
        disabled={disableSubmit}
        onPress={handleRedeem}
      >
        Confirm redeem
      </Button>

      <Text style={styles.noteText}>
        UPI payouts typically arrive in minutes. Card withdrawals may take 1–3 business days depending
        on your bank.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtext: {
    fontSize: 13,
    color: '#666',
    marginBottom: 16,
  },
  methodRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  methodChip: {
    backgroundColor: '#F0F0F0',
  },
  methodChipSelected: {
    backgroundColor: '#FF5733',
  },
  input: {
    backgroundColor: '#fff',
    marginBottom: 14,
  },
  submitButton: {
    marginTop: 8,
    borderRadius: 8,
  },
  noteText: {
    fontSize: 11,
    color: '#888',
    marginTop: 10,
  },
});

