import { deleteTask, getTasks } from '@/lib/database';
import { router, useFocusEffect } from "expo-router";
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function TaskScreen() {
type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
};
const [tasks, setTasks] = useState<Task[]>([]);

//This is to fetch Tasks from database getTask Function
const loadTask = async () => {
  try{
    //Fetch the data from Database and pass data to variable
    const data = await getTasks();
    setTasks(data);
  } catch (error) {
    Alert.alert("Load Error", "Failed to load the task");
  }
};

useFocusEffect(
  useCallback(() => {
    loadTask();
  }, [])
);

//This is for delete function and refresh
const handleDelete = (id: number) => {
  try{
    deleteTask(id);
    loadTask();
  } catch (error) {
    Alert.alert("Delete Error", "Failed to Delete the Task");
  }
}

return (
  <View style = {styles.container}>
    <Text style = {styles.title}>Tasks List</Text>
    <Pressable style = {styles.addButton} onPress={() => router.push("/add-tasks")}>
    <Text style = {styles.addButtonText}>Add Task</Text>
    </Pressable>


  {tasks.length === 0 ? (
        <Text style = {styles.emptyText}> No Task Yet </Text>
  ): (
        <FlatList
        data = {tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({item}) => (
          <View style = {styles.card}>
              <Text style = {styles.taskTitle}> {item.title} </Text>
              <Text style = {styles.taskDescription}> {item.description} </Text>
              <View style = {[
                styles.statusBadge,
                item.status === 'Pending' && styles.statusPending,
                item.status === 'Ongoing' && styles.statusOngoing,
                item.status === 'Finished' && styles.statusFinished,
              ]}>
                <Text style = {styles.statusBadgeText}> {item.status} </Text>
              </View>

          <View style = {styles.actions}>
              <Pressable
              style = {styles.detailButton}
                onPress={() =>
                  router.push({
                  pathname: "/task-detail",
                  params: { id: item.id, title: item.title, description: item.description, status: item.status },
              })}>
              <Text style = {styles.detailButtonText}>View Task Details</Text>
              </Pressable>
              <Pressable
              style = {styles.editButton}
                onPress={() =>
                  router.push({
                  pathname: "/add-tasks",
                  params: { id: item.id, title: item.title, description: item.description, status: item.status },
              })}>
              <Text style = {styles.editButtonText}>Edit</Text>
              </Pressable>
              <Pressable style = {styles.deleteButton} onPress={() => handleDelete(item.id)}>
              <Text style = {styles.deleteButtonText}>Delete</Text>
              </Pressable>
          </View>
          </View>

        )}/>
  ) }

  </View>
)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#F6ECFF", // soft lavender background
  },
  title: {
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 16,
    color: "#4B2E83", // deep purple
    letterSpacing: 0.3,
  },
  addButton: {
    backgroundColor: "#B794F4", // soft purple button
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    alignSelf: "flex-start",
    paddingHorizontal: 20,

    shadowColor: "#9F7AEA",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 4,
  },
  addButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 0.3,
  },
  taskTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
    color: "#3D2463",
  },
  card: {
    backgroundColor: "#FFFFFF", // clean card style
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E6D6FA",

    shadowColor: "#CDB4F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 3,
  },
  taskDescription: {
    fontSize: 14,
    color: "#6B4FA3",
    marginBottom: 10,
    lineHeight: 20,
  },
  statusBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 14,
    alignSelf: "flex-start",
    shadowColor: "#CDB4F6",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 2,
  },
  statusPending: {
    backgroundColor: "#F6AD55", // soft orange
  },
  statusOngoing: {
    backgroundColor: "#63B3ED", // soft blue
  },
  statusFinished: {
    backgroundColor: "#68D391", // soft green
  },
  statusBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  emptyText: {
    fontSize: 16,
    color: "#8A6FBF",
    marginTop: 40,
    textAlign: "center",
  },
  detailButton: {
    backgroundColor: "#B794F4",
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    flex: 1,
    alignItems: "center",
  },
  detailButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 13,
  },
  deleteButton: {
    backgroundColor: "#FFF0F5",
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F3D6E4",
  },
  deleteButtonText: {
    color: "#D6336C",
    fontWeight: "600",
    fontSize: 13,
  },
  editButton: {
    backgroundColor: "#FFFACD",
    padding: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F0E68C",
  },
  editButtonText: {
    color: "#DAA520",
    fontWeight: "600",
    fontSize: 13,
  },
});