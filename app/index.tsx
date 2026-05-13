import { initDatabase } from "@/lib/database";
import { router } from "expo-router";
import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";


export default function Index() {

//useEffect

useEffect(() => {
  try {
    initDatabase();
  } catch (error) {
    console.error("Database Error", "Failed to initialized Database");
  }
}, [])



  return (
    <View style={styles.container}>
      <Text style = {styles.title}>Mini Task Application</Text>
      <Pressable style = {styles.button} onPress={() => router.push("/tasks")}>
      <Text style = {styles.buttonText}>Open Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#F5E9FF", // light purple pastel
  },
  title: {
    fontSize: 35,
    fontWeight: "700",
    marginBottom: 32,
    textAlign: "center",
    color: "#4B2E83", // deep soft purple text
    letterSpacing: 0.5,
    lineHeight: 44,
  },
  button: {
    backgroundColor: "#B794F4", // soft lavender purple
    paddingHorizontal: 36,
    paddingVertical: 16,
    borderRadius: 18,

    shadowColor: "#9F7AEA",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,

    borderWidth: 1,
    borderColor: "rgba(75, 46, 131, 0.15)",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
});