import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, Button, Card, Paragraph, Text, Title } from 'react-native-paper';

export default function ShiftCheckout() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState('Pending');

  // The logic that fires when the shift is over
  const handleEndShiftAndPay = async () => {
    setIsProcessing(true);

    try {
      const res = await fetch('http://localhost:4000/jobs/job-1/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': 'employer-1',
          'x-user-role': 'EMPLOYER',
        },
        body: JSON.stringify({
          freelancerId: 'freelancer-1',
          approvedHours: 4,
          hourlyRate: 250,
        }),
      });
      if (res.ok) {
        setPaymentStatus('Paid ✅');
      } else {
        setPaymentStatus('Failed ❌');
      }
    } catch (error) {
      console.error("Payment failed", error);
      setPaymentStatus('Failed ❌');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title>Shift Summary</Title>
          <Paragraph>Worker: Priya K. (Helper)</Paragraph>
          <Paragraph>Hours Completed: 4 hrs</Paragraph>
          <View style={styles.divider} />
          
          <View style={styles.row}>
            <Text style={styles.boldText}>Total to Pay:</Text>
            <Text style={styles.amount}>₹1,000</Text>
          </View>
        </Card.Content>

        <Card.Actions style={styles.actions}>
          {isProcessing ? (
            <ActivityIndicator animating={true} color="#6200EE" />
          ) : (
            <Button 
              mode="contained" 
              buttonColor={paymentStatus === 'Paid ✅' ? '#4CAF50' : '#6200EE'}
              onPress={handleEndShiftAndPay}
              disabled={paymentStatus === 'Paid ✅'}
            >
              {paymentStatus === 'Paid ✅' ? 'Shift Completed & Paid' : 'End Shift & Release Pay'}
            </Button>
          )}
        </Card.Actions>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FA', padding: 16, justifyContent: 'center' },
  card: { borderRadius: 12, elevation: 4 },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  boldText: { fontWeight: 'bold', fontSize: 16 },
  amount: { fontSize: 20, fontWeight: 'bold', color: '#1A1A1A' },
  actions: { justifyContent: 'center', paddingVertical: 10 }
});