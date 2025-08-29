import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Button, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { Link } from 'expo-router';
import { useIsFocused } from '@react-navigation/native';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function LabTestsScreen() {
  const [labTests, setLabTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const isFocused = useIsFocused();

  const fetchLabTests = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/labtests/')
      .then(response => {
        setLabTests(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("There was an error fetching the lab tests!", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (isFocused) {
      fetchLabTests();
    }
  }, [isFocused]);

  const renderItem = ({ item }) => (
    <View style={styles.labTestItem}>
      <ThemedText type="subtitle">{item.test_name}</ThemedText>
      <ThemedText>Date: {new Date(item.test_date).toLocaleString()}</ThemedText>
      <ThemedText>Status: {item.status}</ThemedText>
    </View>
  );

  if (loading) {
    return (
      <ThemedView style={[styles.container, styles.horizontal]}>
        <ActivityIndicator size="large" />
      </TheThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Upcoming Lab Tests</ThemedText>
      <FlatList
        data={labTests}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        style={styles.list}
        ListEmptyComponent={<ThemedText>No lab tests found.</ThemedText>}
      />
      <Link href="/book-lab-test" asChild>
        <Button title="Book New Lab Test" />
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
  labTestItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    marginBottom: 10,
  },
});
