import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function taskDetail() {
  const { id, title, description, status } = useLocalSearchParams<{
      id: string;
      title: string;
      description: string;
      status: string;
    }>();


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Task Detail</Text>
      <Text style={styles.label}>ID:{id} </Text>
      <Text style={styles.label}>Title: {title} </Text>
      <Text style={styles.label}>Description: {description} </Text>
      <Text style={styles.label}>Status: {status} </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 64,
    backgroundColor: "#F6ECFF", // soft lavender background
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 28,
    color: "#4B2E83", // deep elegant purple
    letterSpacing: 0.3,
  },
  label: {
    fontSize: 15,
    marginBottom: 16,
    color: "#5A3E8C", // soft purple text
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF", // clean card look
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E6D6FA", // light lavender border
    lineHeight: 20,

    shadowColor: "#CDB4F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
});