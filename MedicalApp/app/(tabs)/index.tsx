import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Button, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { Link } from 'expo-router';
import { useIsFocused } from '@react-navigation/native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function AppointmentsScreen() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const isFocused = useIsFocused();

  const fetchAppointments = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/appointments/')
      .then(response => {
        setAppointments(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("There was an error fetching the appointments!", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isFocused) {
      fetchAppointments();
    }
  }, [isFocused]);

  const renderItem = ({ item }) => (
    <View style={styles.appointmentItem}>
      <ThemedText type="subtitle">Appointment with Dr. {item.doctor.user.first_name} {item.doctor.user.last_name}</ThemedText>
      <ThemedText>Date: {new Date(item.appointment_date).toLocaleString()}</ThemedText>
      <ThemedText>Reason: {item.reason}</ThemedText>
    </View>
  );

  if (loading) {
    return (
      <ThemedView style={[styles.container, styles.horizontal]}>
        <ActivityIndicator size="large" />
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Upcoming Appointments</ThemedText>
      <FlatList
        data={appointments}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
        ListEmptyComponent={<ThemedText>No appointments found.</ThemedText>}
      />
      <Link href="/book-appointment" asChild>
        <Button title="Book New Appointment" />
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  horizontal: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 10,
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
