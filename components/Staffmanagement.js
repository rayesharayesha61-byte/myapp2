
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ImageBackground
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const API_URL = "http://192.168.29.155:5000/api/staff"; 
// const API_URL = "https://hotel-backend-cslj.onrender.com";
export default function StaffManagement({ onBack }) {
  const [staffList, setStaffList] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  // 🔹 Fetch staff
  const fetchStaff = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setStaffList(data);
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  // 🔹 Add staff
  const addStaff = async () => {
    if (!name || !role) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, role })
    });

    setName("");
    setRole("");
    fetchStaff();
  };

  // 🔹 Toggle status
  const toggleStatus = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "PUT" });
    fetchStaff();
  };

  // 🔹 Delete staff
  const deleteStaff = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchStaff();
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.role}>{item.role}</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.statusBtn,
          item.status === "Active" ? styles.active : styles.inactive
        ]}
        onPress={() => toggleStatus(item.id)}
      >
        <Text style={styles.statusText}>{item.status}</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => deleteStaff(item.id)}
      >
        <Text style={styles.deleteText}>Delete</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={require("../assets/bg2.jpg")}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Text style={styles.title}>Staff Management</Text>

          <TextInput
            style={styles.input}
            placeholder="Staff Name"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Role"
            value={role}
            onChangeText={setRole}
          />

          <TouchableOpacity style={styles.addBtn} onPress={addStaff}>
            <Text style={styles.addText}>Add Staff</Text>
          </TouchableOpacity>

          <FlatList
            data={staffList}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderItem}
          />

          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <Text style={styles.backText}>Back</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    // backgroundColor: "rgba(85,0,0,0.85)"
      backgroundColor:"rgba(0,0,0,0.37)"
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f5e6c8",
    textAlign: "center",
    marginBottom: 15
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 10
  },
  addBtn: {
    backgroundColor: "#e0a800",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20
  },
  addText: { color: "#fff", fontWeight: "bold" },
  card: {
  backgroundColor: "rgba(85, 0, 0, 0.65)",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12
  },
  name: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  role: { color: "#fff" },
  statusBtn: { padding: 6, borderRadius: 8, marginRight: 6 },
  statusText: { color: "#fff", fontWeight: "bold" },
  active: { backgroundColor: "#4caf50" },
  inactive: { backgroundColor: "#f44336" },
  deleteBtn: {
    backgroundColor: "#550000",
    padding: 6,
    borderRadius: 8
  },
  deleteText: { color: "#fff" },
  backBtn: {
    backgroundColor: "#f5e6c8",
    padding: 14,
    borderRadius: 10
  },
  backText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "#7b1e1e"
  }
});