import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router'; // Import hooks

export default function ConfirmationScreen() {
  const router = useRouter(); // Initialize router to go back
  const params = useLocalSearchParams(); // Get the data passed from the form

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Submission Successful!</Text>
      <Text style={styles.label}>Student ID: {params.studentId}</Text>
      <Text style={styles.label}>Full Name: {params.fullName}</Text>
      <Text style={styles.label}>Course: {params.course}</Text>
      <Text style={styles.label}>Year Level: {params.yearLevel}</Text>
      <Button title="Go Back" onPress={() => router.back()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: 'white' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { fontSize: 18, marginBottom: 10 },
});