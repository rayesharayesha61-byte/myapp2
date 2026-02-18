
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
export default function EarningsReport({ onBack }) {
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Earnings" onBack={onBack} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Today's Earnings */}
        <View style={styles.card}>
          <Text style={styles.title}>Today</Text>
          <Text style={styles.amount}>₹2,500</Text>
        </View>

        {/* This Week */}
        <View style={styles.card}>
          <Text style={styles.title}>This Week</Text>
          <Text style={styles.amount}>₹15,200</Text>
        </View>

        {/* This Month */}
        <View style={styles.card}>
          <Text style={styles.title}>This Month</Text>
          <Text style={styles.amount}>₹48,000</Text>
        </View>

        {/* This Year */}
        <View style={styles.card}>
          <Text style={styles.title}>This Year</Text>
          <Text style={styles.amount}>₹5,60,000</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const Header = ({ title, onBack }) => (
  <View style={styles.header}>
    <Ionicons name="arrow-back" size={24} color="#fff" onPress={onBack} />
    <Text style={styles.headerText}>{title}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f1e7" },

  header: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#7b2d2d",
    alignItems: "center"
  },
  headerText: { color: "#fff", fontSize: 18, fontWeight: "600", marginLeft: 12 },

  content: { padding: 16 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3
  },

  title: {
    fontSize: 16,
    color: "#7b2d2d",
    fontWeight: "600",
    marginBottom: 8
  },

  amount: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333"
  }
});