import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';

// Importing your actual screen files
import BusinessDashboard from './screens/Dashboard';
import ReviewApplicants from './screens/ReviewApplicants';
import WorkerTracking from './screens/Tracking';
import ShiftCheckout from './screens/Payment';
import FreelancerOnboarding from './screens/Onboarding';
import PostJob from './screens/PostJob';

const Stack = createNativeStackNavigator();

// The Main Menu
function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('./assets/kitchsort-logo.jpg')}
        style={styles.watermark}
        resizeMode="contain"
      />
      <View style={styles.logoContainer}>
        <Image
          source={require('./assets/kitchsort-logo.jpg')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <Text style={styles.header}>KitchSort</Text>
      <Text style={styles.subHeader}>TWFS Cafe - Active Session</Text>

      <View style={styles.cardGroup}>
        <Pressable
          style={({ pressed }) => [
            styles.card,
            styles.cardAccentDash,
            pressed && styles.cardPressed,
          ]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.cardIcon}>📊</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle} numberOfLines={2} ellipsizeMode="tail">
              Business Dashboard
            </Text>
            <Text style={styles.cardSubtitle} numberOfLines={1} ellipsizeMode="tail">
              Live view of today’s shifts
            </Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.card,
            styles.cardAccentAmber,
            pressed && styles.cardPressed,
          ]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('PostJob')}
        >
          <Text style={styles.cardIcon}>📌</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle} numberOfLines={2} ellipsizeMode="tail">
              Post a Job
            </Text>
            <Text style={styles.cardSubtitle} numberOfLines={1} ellipsizeMode="tail">
              Reach nearby chefs &amp; crew
            </Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.card,
            styles.cardAccentViolet,
            pressed && styles.cardPressed,
          ]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('Review')}
        >
          <Text style={styles.cardIcon}>🧑‍🍳</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle} numberOfLines={2} ellipsizeMode="tail">
              Review Applicants
            </Text>
            <Text style={styles.cardSubtitle} numberOfLines={1} ellipsizeMode="tail">
              Swipes and shortlist in seconds
            </Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.card,
            styles.cardAccentTeal,
            pressed && styles.cardPressed,
          ]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('Tracking')}
        >
          <Text style={styles.cardIcon}>📍</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle} numberOfLines={2} ellipsizeMode="tail">
              Track Worker
            </Text>
            <Text style={styles.cardSubtitle} numberOfLines={1} ellipsizeMode="tail">
              Live ETA to your venue
            </Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.card,
            styles.cardAccentAmber,
            pressed && styles.cardPressed,
          ]}
          android_ripple={{ color: 'rgba(0,0,0,0.06)' }}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.cardIcon}>💳</Text>
          <View style={styles.cardTextBlock}>
            <Text style={styles.cardTitle} numberOfLines={2} ellipsizeMode="tail">
              Checkout &amp; Pay
            </Text>
            <Text style={styles.cardSubtitle} numberOfLines={1} ellipsizeMode="tail">
              Approve hours &amp; release pay
            </Text>
          </View>
          <Text style={styles.cardChevron}>›</Text>
        </Pressable>

      </View>

      <Text style={styles.footerText}>Powered by KitchSort 2026</Text>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#1A1A1A' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'KitchSort' }} />
        <Stack.Screen name="Dashboard" component={BusinessDashboard} options={{ title: 'Live Shifts' }} />
        <Stack.Screen name="Review" component={ReviewApplicants} options={{ title: 'Hire Pro' }} />
        <Stack.Screen name="Tracking" component={WorkerTracking} options={{ title: 'Live Map' }} />
        <Stack.Screen name="Checkout" component={ShiftCheckout} options={{ title: 'Release Pay' }} />
        <Stack.Screen name="Onboarding" component={FreelancerOnboarding} options={{ title: 'Pro Setup' }} />
        <Stack.Screen name="PostJob" component={PostJob} options={{ title: 'Post a Job' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 40,
    position: 'relative',
  },
  logoContainer: {
    marginBottom: 12,
  },
  logo: {
    width: 160,
    height: 60,
  },
  watermark: {
    position: 'absolute',
    opacity: 0.04,
    width: '140%',
    height: '140%',
    top: '10%',
    alignSelf: 'center',
  },
  header: { fontSize: 24, fontWeight: 'bold', color: '#1A1A1A', marginBottom: 5 },
  subHeader: { fontSize: 16, color: '#666', marginBottom: 30 },
  cardGroup: {
    width: '100%',
    maxWidth: 460,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    flex: 1,
  },
  card: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 26,
    paddingHorizontal: 20,
    borderRadius: 18,
    backgroundColor: '#FDF3E0',
    minHeight: 176,
    borderWidth: 1,
    borderColor: 'rgba(26,26,26,0.06)',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 16,
  },
  cardPressed: {
    transform: [{ scale: 0.99 }],
    shadowOpacity: 0.10,
  },
  cardDark: {
    backgroundColor: '#1A1A1A',
    borderColor: 'rgba(255,255,255,0.08)',
  },
  cardPressedDark: {
    transform: [{ scale: 0.99 }],
    shadowOpacity: 0.18,
  },
  cardAccentDash: { borderLeftWidth: 6, borderLeftColor: '#FF5733' },
  cardAccentViolet: { borderLeftWidth: 6, borderLeftColor: '#6C5CE7' },
  cardAccentTeal: { borderLeftWidth: 6, borderLeftColor: '#00B894' },
  cardAccentAmber: { borderLeftWidth: 6, borderLeftColor: '#F39C12' },
  cardTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  cardIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  cardIconDark: {
    opacity: 0.95,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
    lineHeight: 21,
  },
  cardTitleDark: {
    color: '#fff',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#777',
    lineHeight: 18,
  },
  cardSubtitleDark: {
    color: '#E0E0E0',
  },
  cardChevron: {
    marginLeft: 8,
    fontSize: 24,
    lineHeight: 24,
    color: 'rgba(26,26,26,0.35)',
  },
  cardChevronDark: {
    color: 'rgba(255,255,255,0.35)',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    marginBottom: 12,
  },
});