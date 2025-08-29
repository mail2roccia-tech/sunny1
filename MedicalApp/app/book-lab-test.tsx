import React, { useState } from 'react';
import { StyleSheet, View, Button, TextInput, Alert } from 'react-native';
import axios from 'axios';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function BookLabTestScreen() {
  const [testName, setTestName] = useState('');
  const [testDate, setTestDate] = useState('');
  const router = useRouter();

  const handleBooking = () => {
    if (!testName || !testDate) {
      Alert.alert('Error', 'Please fill all fields.');
      return;
    }

    const labTestData = {
      patient: 1, // Hardcoded patient ID
      test_name: testName,
      test_date: new Date(testDate).toISOString(),
      status: 'Pending',
    };

    axios.post('http://127.0.0.1:8000/api/labtests/', labTestData)
      .then(response => {
        Alert.alert('Success', 'Lab test booked successfully!');
        router.back();
      })
      .catch(error => {
        console.error("There was an error booking the lab test!", error);
        Alert.alert('Error', 'Could not book lab test.');
      });
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Book a New Lab Test</ThemedText>

      <ThemedText style={styles.label}>Test Name:</ThemedText>
      <TextInput
        style={styles.input}
        value={testName}
        onChangeText={setTestName}
        placeholder="e.g., Complete Blood Count"
      />

      <ThemedText style={styles.label}>Date (YYYY-MM-DD HH:MM):</ThemedText>
      <TextInput
        style={styles.input}
        value={testDate}
        onChangeText={setTestDate}
        placeholder="e.g., 2025-12-28 09:00"
      />

      <Button title="Book Lab Test" onPress={handleBooking} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  label: {
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
});
