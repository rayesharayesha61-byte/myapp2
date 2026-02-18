
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity
} from "react-native";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

const BASE_URL = "http://192.168.29.155:5000";
// const BASE_URL = "https://hotel-backend-cslj.onrender.com";
export default function SupplierMenu({ onBack }) {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    axios.get(`${BASE_URL}/menu`).then(res => setMenuItems(res.data));
  }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>

        {/*  Top Header with Arrow */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color="#5D1A1A" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Menu List</Text>

          {/* spacer */}
          <View style={{ width: 24 }} />
        </View>

        <FlatList
          data={menuItems}
          keyExtractor={(i) => i.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: `data:image/jpeg;base64,${item.image}` }}
                style={styles.image}
              />

              <View>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
              </View>
            </View>
          )}
        />

      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F6F1EB"
  },

  container: {
    flex: 1,
    backgroundColor: "#F6F1EB",
    padding: 16
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#5D1A1A"
  },

  /* Card */
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 14,
    marginBottom: 14,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 14,
    backgroundColor: "#EEE"
  },

  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#3E2723"
  },

  price: {
    fontSize: 16,
    fontWeight: "500",
    marginTop: 4,
    color: "#8D6E63"
  }
});