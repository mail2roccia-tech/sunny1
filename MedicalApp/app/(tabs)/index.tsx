import React from 'react';
import { StyleSheet, View, Button, FlatList } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

const appointments = [
  { id: '1', doctor: 'Dr. Smith', date: '2025-09-10 at 10:00 AM', reason: 'Checkup' },
  { id: '2', doctor: 'Dr. Jones', date: '2025-09-12 at 2:30 PM', reason: 'Follow-up' },
];

export default function AppointmentsScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.appointmentItem}>
      <ThemedText type="subtitle">Appointment with {item.doctor}</ThemedText>
      <ThemedText>Date: {item.date}</ThemedText>
      <ThemedText>Reason: {item.reason}</ThemedText>
    </View>
  );

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Upcoming Appointments</ThemedText>
      <FlatList
        data={appointments}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        style={styles.list}
      />
      <Button
        title="Book New Appointment"
        onPress={() => {
          // TODO: Implement navigation to booking screen
          alert('Navigate to booking screen');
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
  appointmentItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginBottom: 10,
  },
});
