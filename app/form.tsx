import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router'; // Import useRouter

export default function FormScreen() {
  const router = useRouter(); // Initialize the router
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [yearLevel, setYearLevel] = useState('');

  const handleSubmit = () => {
    // Navigate to the confirmation screen and pass data as params
    router.push({
      pathname: "/confirmation",
      params: { studentId, fullName, course, yearLevel }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Student ID</Text>
      <TextInput style={styles.input} value={studentId} onChangeText={setStudentId} />

      <Text style={styles.label}>Full Name</Text>
      <TextInput style={styles.input} value={fullName} onChangeText={setFullName} />

      <Text style={styles.label}>Course</Text>
      <TextInput style={styles.input} value={course} onChangeText={setCourse} />

      <Text style={styles.label}>Year Level</Text>
      <TextInput style={styles.input} value={yearLevel} onChangeText={setYearLevel} keyboardType="numeric" />

      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: 'white' }, // Added background color
  label: { fontSize: 16, marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
});
