import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Chip, Divider, List } from 'react-native-paper';

export default function Wallet({ navigation }) {
  const [view, setView] = useState<'daily' | 'monthly'>('daily');
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const loadSummary = async () => {
      try {
        const res = await fetch('http://localhost:4000/wallet/summary', {
          headers: {
            'x-user-id': 'freelancer-1',
            'x-user-role': 'FREELANCER',
          },
        });
        const json = await res.json();
        setSummary(json);
      } catch (e) {
        console.warn('Failed to load wallet summary', e);
      }
    };
    loadSummary();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.balanceLabel}>Available balance</Text>
      <Text style={styles.balanceValue}>
        ₹{' '}
        {summary
          ? Number(summary.availableBalance || 0).toLocaleString('en-IN')
          : '0'}
      </Text>

      <View style={styles.viewSwitchRow}>
        <Chip
          selected={view === 'daily'}
          onPress={() => setView('daily')}
          style={[styles.viewChip, view === 'daily' && styles.viewChipSelected]}
          textStyle={{ color: view === 'daily' ? '#fff' : '#333' }}
        >
          Date wise
        </Chip>
        <Chip
          selected={view === 'monthly'}
          onPress={() => setView('monthly')}
          style={[styles.viewChip, view === 'monthly' && styles.viewChipSelected]}
          textStyle={{ color: view === 'monthly' ? '#fff' : '#333' }}
        >
          Month wise
        </Chip>
      </View>

      <Divider style={{ marginVertical: 12 }} />

      {view === 'daily' ? (
        <View>
          {(summary?.daily || []).map((item) => (
            <List.Item
              key={item.date}
              title={item.shift || item.label || item.date}
              description={item.label || item.date}
              right={() => (
                <Text style={styles.amountText}>₹ {item.amount}</Text>
              )}
            />
          ))}
        </View>
      ) : (
        <View>
          {(summary?.monthly || []).map((item) => (
            <List.Item
              key={item.month}
              title={item.label || item.month}
              description={`${item.shifts || 0} shifts`}
              right={() => (
                <Text style={styles.amountText}>₹ {item.amount}</Text>
              )}
            />
          ))}
        </View>
      )}

      <Button
        mode="contained"
        buttonColor="#FF5733"
        style={styles.redeemButton}
        onPress={() => navigation.navigate('Redeem')}
      >
        Redeem earnings
      </Button>

      <Text style={styles.footerText}>Wallet data from mock API (local).</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
  },
  balanceLabel: {
    fontSize: 14,
    color: '#666',
  },
  balanceValue: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1A1A1A',
    marginTop: 4,
    marginBottom: 14,
  },
  viewSwitchRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  viewChip: {
    backgroundColor: '#F0F0F0',
  },
  viewChipSelected: {
    backgroundColor: '#FF5733',
  },
  amountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    alignSelf: 'center',
  },
  redeemButton: {
    marginTop: 20,
    borderRadius: 8,
  },
  footerText: {
    fontSize: 11,
    color: '#999',
    marginTop: 10,
    textAlign: 'center',
  },
});

