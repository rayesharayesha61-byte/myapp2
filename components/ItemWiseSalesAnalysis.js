
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ImageBackground
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";

const BASE_URL = "http://192.168.29.155:5000";
// const BASE_URL = "https://hotel-backend-cslj.onrender.com";
export default function ItemWiseSalesAnalysis({ onBack }) {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/api/sales/items`)
      .then(res => setSales(res.data || []))
      .catch(err => console.log("Error fetching sales:", err));
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.itemCard}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemQty}>Sold: {item.quantity}</Text>
      <Text style={styles.itemAmount}>₹ {item.total_amount}</Text>
    </View>
  );

  return (
    <ImageBackground
      source={require("../assets/item.jpg")}
      style={styles.bg}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.title}>Item-wise Sales Analysis</Text>

        <FlatList
          data={sales}
          keyExtractor={(item, index) => index.toString()}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
        />

        <TouchableOpacity style={styles.backBtn} onPress={onBack}>
          <Text style={styles.backText}>Back to Admin</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1
  },
  safeArea: {
    flex: 1,
    padding: 20,
      backgroundColor:"rgba(0,0,0,0.37)"
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#f5e6c8"
  },
  itemCard: {
    backgroundColor: "rgba(224,168,0,0.45)",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15
  },
  itemName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff"
  },
  itemQty: {
    fontSize: 16,
    color: "#fff",
    marginTop: 5
  },
  itemAmount: {
    fontSize: 16,
    color: "#fff",
    marginTop: 3
  },
  backBtn: {
    marginTop: 15,
    backgroundColor: "rgba(123,30,30,0.9)",
    padding: 15,
    borderRadius: 10,
    alignItems: "center"
  },
  backText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16
  }
});