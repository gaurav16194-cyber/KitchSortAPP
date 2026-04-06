import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, Chip, Title, ProgressBar } from 'react-native-paper';

export default function FreelancerOnboarding() {
  const [selectedSkills, setSelectedSkills] = useState(['All-rounder']);
  const [pastGig, setPastGig] = useState('');

  const availableSkills = ['Chef', 'Dishwasher', 'Barista', 'Helper', 'Manager', 'Cleaner'];

  const toggleSkill = (skill) => {
    if (selectedSkills.includes(skill)) {
      setSelectedSkills(selectedSkills.filter(s => s !== skill));
    } else {
      setSelectedSkills([...selectedSkills, skill]);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Progress Indicator */}
      <ProgressBar progress={0.6} color="#FF5733" style={styles.progressBar} />
      
      <Title style={styles.header}>What are your superpowers?</Title>
      <Text style={styles.subtext}>Tap all the roles you can crush during a rush.</Text>

      {/* The Skill Tree */}
      <View style={styles.chipContainer}>
        {availableSkills.map(skill => (
          <Chip
            key={skill}
            selected={selectedSkills.includes(skill)}
            onPress={() => toggleSkill(skill)}
            style={[styles.chip, selectedSkills.includes(skill) && styles.chipSelected]}
            textStyle={{ color: selectedSkills.includes(skill) ? '#fff' : '#333' }}
          >
            {skill}
          </Chip>
        ))}
      </View>

      <View style={styles.divider} />

      {/* Experience Tagging */}
      <Title style={styles.header}>Any notable experience?</Title>
      <Text style={styles.subtext}>Drop a name to boost your Trust Score instantly.</Text>
      
      <TextInput
        mode="outlined"
        label="E.g., Shift Manager at TWFS Cafe, or Prep at ChocoBerry"
        value={pastGig}
        onChangeText={setPastGig}
        style={styles.input}
        activeOutlineColor="#6200EE"
      />

      {/* CTA */}
      <Button 
        mode="contained" 
        style={styles.nextBtn} 
        buttonColor="#1A1A1A"
        onPress={async () => {
          try {
            await fetch('http://localhost:4000/freelancers/profile', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                'x-user-id': 'freelancer-1',
                'x-user-role': 'FREELANCER',
              },
              body: JSON.stringify({
                skills: selectedSkills,
                pastGig,
              }),
            });
          } catch (e) {
            console.warn('Failed to save profile', e);
          }
        }}
      >
        Next: Verify Identity 🔒
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#fff', padding: 20 },
  progressBar: { height: 8, borderRadius: 4, marginBottom: 30, marginTop: 10 },
  header: { fontSize: 22, fontWeight: 'bold', color: '#1A1A1A' },
  subtext: { fontSize: 14, color: '#666', marginBottom: 20 },
  chipContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  chip: { backgroundColor: '#F0F0F0', borderRadius: 20 },
  chipSelected: { backgroundColor: '#6200EE' },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginVertical: 25 },
  input: { backgroundColor: '#fff', marginBottom: 30 },
  nextBtn: { paddingVertical: 8, borderRadius: 8, marginTop: 'auto' }
});