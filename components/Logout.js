import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function Logout({ onConfirm }) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Are you sure?</Text>
      <TouchableOpacity style={styles.btn} onPress={onConfirm}>
        <Text style={styles.btnText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 18, marginBottom: 20 },
  btn: { backgroundColor: "#b71c1c", padding: 14, borderRadius: 10 },
  btnText: { color: "#fff", fontSize: 16 }
});