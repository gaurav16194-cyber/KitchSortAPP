import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, Pressable } from 'react-native';

import FreelancerOnboarding from './screens/Onboarding';
import Wallet from './screens/Wallet';
import Redeem from './screens/Redeem';
import FindShifts from './screens/FindShifts';

const Stack = createNativeStackNavigator();

function PartnerHome({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logoText}>KitchSort Partner</Text>
      <Text style={styles.subHeader}>For Freelancers &amp; Pros</Text>

      <View style={styles.cardGroup}>
        <Pressable
          style={({ pressed }) => [styles.card, styles.cardAccentPurple, pressed && styles.cardPressed]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('Onboarding')}
        >
          <Text style={styles.cardIcon}>✨</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle}>Complete your profile</Text>
            <Text style={styles.cardSubtitle}>Skill tags, experience, trust score</Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.card, styles.cardAccentTeal, pressed && styles.cardPressed]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('Wallet')}
        >
          <Text style={styles.cardIcon}>👛</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle}>Wallet</Text>
            <Text style={styles.cardSubtitle}>See income by day &amp; month</Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.card, styles.cardAccentOrange, pressed && styles.cardPressed]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('FindShifts')}
        >
          <Text style={styles.cardIcon}>📍</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle}>Find nearby shifts</Text>
            <Text style={styles.cardSubtitle}>Auto-pop notifications from venues</Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>
      </View>

      <Text style={styles.footerText}>Powered by KitchSort 2026</Text>
    </View>
  );
}

export default function PartnerApp() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="PartnerHome"
        screenOptions={{
          headerStyle: { backgroundColor: '#1A1A1A' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen
          name="PartnerHome"
          component={PartnerHome}
          options={{ title: 'KitchSort Partner' }}
        />
        <Stack.Screen
          name="Onboarding"
          component={FreelancerOnboarding}
          options={{ title: 'Freelancer Onboarding' }}
        />
        <Stack.Screen
          name="Wallet"
          component={Wallet}
          options={{ title: 'Wallet' }}
        />
        <Stack.Screen
          name="Redeem"
          component={Redeem}
          options={{ title: 'Redeem earnings' }}
        />
        <Stack.Screen
          name="FindShifts"
          component={FindShifts}
          options={{ title: 'Nearby shifts' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  logoText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  subHeader: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    marginBottom: 24,
  },
  cardGroup: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 16,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.06)',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
    marginBottom: 16,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
    shadowOpacity: 0.1,
  },
  cardAccentPurple: { borderLeftWidth: 5, borderLeftColor: '#6C5CE7' },
  cardAccentTeal: { borderLeftWidth: 5, borderLeftColor: '#00B894' },
  cardAccentOrange: { borderLeftWidth: 5, borderLeftColor: '#FF5733' },
  cardIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  cardTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 3,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#777',
  },
  cardChevron: {
    marginLeft: 6,
    fontSize: 22,
    lineHeight: 22,
    color: 'rgba(26,26,26,0.35)',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
});

