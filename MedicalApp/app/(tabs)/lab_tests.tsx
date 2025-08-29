import React from 'react';
import { StyleSheet, View, Button, FlatList } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

const labTests = [
  { id: '1', name: 'Blood Test', date: '2025-09-11 at 9:00 AM', status: 'Pending' },
  { id: '2', name: 'X-Ray', date: '2025-09-15 at 11:00 AM', status: 'Pending' },
];

export default function LabTestsScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.labTestItem}>
      <ThemedText type="subtitle">{item.name}</ThemedText>
      <ThemedText>Date: {item.date}</ThemedText>
      <ThemedText>Status: {item.status}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Upcoming Lab Tests</ThemedText>
      <FlatList
        data={labTests}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />
      <Button
        title="Book New Lab Test"
        onPress={() => {
          // TODO: Implement navigation to booking screen
          alert('Navigate to lab test booking screen');
        }}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  list: {
    marginTop: 20,
  },
  labTestItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginBottom: 10,
  },
});
