import { addTask, updateTask } from "@/lib/database";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";


const statusOptions = ["Pending", "Ongoing", "Finished"];
export default function AddTaskScreen() {
  const params = useLocalSearchParams();
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const edit = !!params.id;
    setIsEditing(edit);
    if (edit) {
      setTitle(params.title as string || "");
      setDescription(params.description as string || "");
      setStatus(params.status as string || "");
    } else {
      setTitle("");
      setDescription("");
      setStatus("");
    }
  }, [params.id, params.title, params.description, params.status]);

  // Function to get status-specific styling
  const getStatusButtonStyle = (option: string) => {
    if (status !== option) return {};
    switch (option) {
      case "Pending":
        return styles.statusPendingActive;
      case "Ongoing":
        return styles.statusOngoingActive;
      case "Finished":
        return styles.statusFinishedActive;
      default:
        return {};
    }
  };


  const handleSave = async () => {
    try {
        if (!title.trim()) {
            throw new Error("Task title is required");
        }
        if (isEditing) {
          updateTask(Number(params.id), title, description, status);
          Alert.alert("Updated!", `Task "${title}" updated successfully.`);
        } else {
          // call the addTask Function from database file
          addTask(title, description, status);
          Alert.alert("Saved!", `Task "${title}" added successfully.`);
        }
        // Clear fields and reset to add mode
        setTitle("");
        setDescription("");
        setStatus("");
        setIsEditing(false);
    } catch (error) {
      Alert.alert("Error", error instanceof Error ? error.message : "Something Went Wrong");
    }
  }



  return (
    <ScrollView style={styles.containe} keyboardShouldPersistTaps="handled">
      <Text style = {styles.title}>{isEditing ? "Edit Task" : "Add Task"}</Text>

    <TextInput
    style = {[styles.input,]}
    placeholder = "Enter Task Title: "
    value = {title}
    onChangeText = {setTitle}
    autoFocus={true}
    />

    <TextInput
    style = {[styles.input, styles.textArea]}
    placeholder = "Enter Task Description: "
    value = {description}
    onChangeText = {setDescription}
    multiline={true}
    />

    <Text style = {styles.label}>Select Status:</Text>
    <View style = {styles.statusContainer}>
      {statusOptions.map((option) => (
        <TouchableOpacity
        key = {option}
        activeOpacity={0.7}
        style = {[styles.statusButton,
        status === option && styles.statusButtonActive,
        getStatusButtonStyle(option)
        ]}
        onPress={() => setStatus(option)}
        >
          <Text
          style = {[styles.statusButtonText,
          status === option && styles.statusButtonTextActive,
          ]}
          >{option}</Text>

        </TouchableOpacity>

      ))}

    </View>
    <TouchableOpacity activeOpacity={0.8} style = {styles.button} onPress={handleSave}>
        <Text style = {styles.buttontext}>{isEditing ? "Update Task" : "Save Task"}</Text>
    </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  containe: {
    flex: 1,
    padding: 24,
    paddingTop: 64,
    backgroundColor: "#F6ECFF", // soft lavender background
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 28,
    color: "#4B2E83", // deep purple text
    letterSpacing: 0.3,
  },
  input: {
    borderWidth: 1.2,
    borderColor: "#D6C2F0",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    color: "#2E1A47",
    backgroundColor: "#FFFFFF",
    fontSize: 15,

    shadowColor: "#CDB4F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 2,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#B794F4", // soft purple button
    padding: 16,
    borderRadius: 14,

    shadowColor: "#9F7AEA",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  buttontext: {
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
    letterSpacing: 0.4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 14,
    color: "#6B4FA3", // muted purple label
    letterSpacing: 0.3,
  },
  statusButton: {
    borderWidth: 1.2,
    borderColor: "#D6C2F0",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 22,
    backgroundColor: "#FFFFFF",
  },
  statusButtonActive: {
    borderColor: "#B794F4",
  },
  statusPendingActive: {
    backgroundColor: "#F6AD55", // soft orange pastel
  },
  statusOngoingActive: {
    backgroundColor: "#63B3ED", // soft blue pastel
  },
  statusFinishedActive: {
    backgroundColor: "#68D391", // soft green pastel
  },
  statusContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 28,
    flexWrap: "wrap",
  },
  statusButtonText: {
    color: "#6B4FA3",
    fontWeight: "500",
  },
  statusButtonTextActive: {
    color: "#fff",
    fontWeight: "700",
  },
});