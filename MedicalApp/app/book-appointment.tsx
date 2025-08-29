import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Button, TextInput, Alert } from 'react-native';
import axios from 'axios';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function BookAppointmentScreen() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [reason, setReason] = useState('');
  const router = useRouter();

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/doctors/')
      .then(response => {
        setDoctors(response.data);
        if (response.data.length > 0) {
          setSelectedDoctor(response.data[0].id);
        }
      })
      .catch(error => {
        console.error("There was an error fetching the doctors!", error);
      });
  }, []);

  const handleBooking = () => {
    if (!selectedDoctor || !appointmentDate || !reason) {
      Alert.alert('Error', 'Please fill all fields.');
      return;
    }

    const appointmentData = {
      doctor: selectedDoctor,
      patient: 1, // Hardcoded patient ID
      appointment_date: new Date(appointmentDate).toISOString(),
      reason: reason,
      status: 'Scheduled',
    };

    axios.post('http://127.0.0.1:8000/api/appointments/', appointmentData)
      .then(response => {
        Alert.alert('Success', 'Appointment booked successfully!');
        router.back();
      })
      .catch(error => {
        console.error("There was an error booking the appointment!", error);
        Alert.alert('Error', 'Could not book appointment.');
      });
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Book a New Appointment</ThemedText>

      <ThemedText style={styles.label}>Select Doctor:</ThemedText>
      <Picker
        selectedValue={selectedDoctor}
        onValueChange={(itemValue, itemIndex) => setSelectedDoctor(itemValue)}
      >
        {doctors.map(doctor => (
          <Picker.Item key={doctor.id} label={`Dr. ${doctor.user.first_name} ${doctor.user.last_name}`} value={doctor.id} />
        ))}
      </Picker>

      <ThemedText style={styles.label}>Date (YYYY-MM-DD HH:MM):</ThemedText>
      <TextInput
        style={styles.input}
        value={appointmentDate}
        onChangeText={setAppointmentDate}
        placeholder="e.g., 2025-12-25 14:30"
      />

      <ThemedText style={styles.label}>Reason:</ThemedText>
      <TextInput
        style={styles.input}
        value={reason}
        onChangeText={setReason}
        placeholder="e.g., Annual Checkup"
      />

      <Button title="Book Appointment" onPress={handleBooking} />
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
