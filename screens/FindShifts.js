import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { Text, List, Chip, ActivityIndicator } from 'react-native-paper';

export default function FindShifts() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filterRole, setFilterRole] = useState('All');

  const loadJobs = async () => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:4000/jobs/nearby', {
        headers: {
          'x-user-id': 'freelancer-1',
          'x-user-role': 'FREELANCER',
        },
      });
      const json = await res.json();
      setJobs(json || []);
    } catch (e) {
      console.warn('Failed to load nearby jobs', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadJobs();
  };

  const roles = ['All', ...Array.from(new Set(jobs.map((j) => j.role).filter(Boolean)))];
  const visibleJobs =
    filterRole === 'All' ? jobs : jobs.filter((j) => j.role === filterRole);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text style={styles.header}>Nearby shifts</Text>
      <Text style={styles.subtext}>
        Shifts posted by venues on KitchSort. Tap into details in future versions.
      </Text>

      <View style={styles.filterRow}>
        {roles.map((r) => (
          <Chip
            key={r}
            selected={filterRole === r}
            onPress={() => setFilterRole(r)}
            style={[styles.chip, filterRole === r && styles.chipSelected]}
            textStyle={{ color: filterRole === r ? '#fff' : '#333' }}
          >
            {r}
          </Chip>
        ))}
      </View>

      {loading && jobs.length === 0 ? (
        <View style={styles.loadingRow}>
          <ActivityIndicator animating color="#FF5733" />
          <Text style={styles.loadingText}>Fetching shifts…</Text>
        </View>
      ) : visibleJobs.length === 0 ? (
        <Text style={styles.emptyText}>No open shifts yet. Pull to refresh.</Text>
      ) : (
        visibleJobs.map((job) => (
          <List.Item
            key={job.id}
            title={`${job.role} @ ${job.venueName}`}
            description={`${job.location || ''}${
              job.shiftTime ? ' • ' + job.shiftTime : ''
            }`}
            right={() => (
              <Text style={styles.amountText}>
                {job.hourlyRate ? `₹${job.hourlyRate}/hr` : ''}
              </Text>
            )}
            style={styles.listItem}
          />
        ))
      )}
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
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  chip: {
    backgroundColor: '#F0F0F0',
  },
  chipSelected: {
    backgroundColor: '#FF5733',
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  loadingText: {
    marginLeft: 8,
    color: '#666',
  },
  emptyText: {
    marginTop: 20,
    color: '#888',
    fontSize: 13,
  },
  listItem: {
    borderRadius: 8,
    backgroundColor: '#F9FAFB',
    marginBottom: 8,
  },
  amountText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1A1A1A',
    alignSelf: 'center',
  },
});

