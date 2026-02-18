
import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, SafeAreaView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboard({ onProfile, onOrder, onDashboard, onTableSelect, tableAmounts }) {
  const [tab, setTab] = useState("All");

  // Compute table orders dynamically
  const orders = [1, 2, 3].map((tableNo) => ({
    id: tableNo,
    table: tableNo,
    bill: tableAmounts[tableNo] || 0,
    status: tableAmounts[tableNo] ? "Occupied" : "Empty",
    color: tableAmounts[tableNo] ? "#E0A028" : "#9E9E9E"
  }));

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerText}>Hello, Staff!</Text>
        <Ionicons name="notifications-outline" size={22} color="#333" />
      </View>

      {/* TABS */}
      <View style={styles.tabs}>
        {["All", "Preparing", "Completed"].map(item => (
          <TouchableOpacity key={item} style={[styles.tab, tab === item && styles.activeTab]} onPress={() => setTab(item)}>
            <Text style={[styles.tabText, tab === item && styles.activeTabText]}>{item}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* TABLE LIST */}
      <FlatList
        data={orders}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => onTableSelect(item.table)}>
            <View style={styles.row}>
              <Text style={styles.table}>Table {item.table}</Text>
              <Text style={styles.bill}>₹{item.bill}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.today}>Today ₹ {item.bill}</Text>
              <View style={[styles.statusBtn, { backgroundColor: item.color }]}>
                <Text style={styles.statusText}>{item.status}</Text>
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.bill}>Tap to add order</Text>
              <Ionicons name="chevron-forward" size={16} color="#777" />
            </View>
          </TouchableOpacity>
        )}
      />

      {/* BOTTOM NAV */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem} onPress={onDashboard}>
          <Ionicons name="home" size={20} color="#fff" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={onOrder}>
          <Ionicons name="receipt-outline" size={20} color="#fff" />
          <Text style={styles.navText}>Order</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="restaurant" size={20} color="#FFD27D" />
          <Text style={styles.navText}>Menu</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem} onPress={onProfile}>
          <Ionicons name="person" size={20} color="#fff" />
          <Text style={styles.navText}>Profile</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8F0" },
  header: { flexDirection: "row", justifyContent: "space-between", padding: 16, backgroundColor: "#550000" },
  headerText: { color: "#FFD27D", fontSize: 18, fontWeight: "bold" },
  tabs: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  tab: { paddingVertical: 6, paddingHorizontal: 14, borderRadius: 20, backgroundColor: "#E0E0E0" },
  activeTab: { backgroundColor: "#550000" },
  tabText: { color: "#333", fontSize: 12 },
  activeTabText: { color: "#FFD27D" },
  card: { backgroundColor: "#fff", marginHorizontal: 16, marginVertical: 8, padding: 14, borderRadius: 12, elevation: 3 },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginVertical: 4 },
  table: { fontSize: 16, fontWeight: "bold", color: "#550000" },
  bill: { fontSize: 14, color: "#333" },
  today: { fontSize: 12, color: "#777" },
  statusBtn: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 12 },
  statusText: { fontSize: 11, color: "#fff" },
  bottomNav: { flexDirection: "row", justifyContent: "space-around", backgroundColor: "#550000", paddingVertical: 10 },
  navItem: { alignItems: "center" },
  navText: { fontSize: 10, color: "#fff", marginTop: 2 }
});