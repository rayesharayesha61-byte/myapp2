
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";

const BASE_URL = "http://192.168.29.155:5000";
//  const BASE_URL = "https://hotel-backend-cslj.onrender.com";
export default function Menu({
  table,
  cart,
  setCart,
  setTableAmounts,
  ordersByTable,
  setOrdersByTable,
  onBack
}) {
  const [menu, setMenu] = useState([]);
  const [mealFilter, setMealFilter] = useState("breakfast"); // breakfast | lunch | dinner
  const [typeFilter, setTypeFilter] = useState("veg"); // veg | nonveg

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const res = await axios.get(`${BASE_URL}/menu`);
    setMenu(res.data);
  };

  const addItem = (item) => {
    const exist = cart.find(i => i.id === item.id);
    exist
      ? setCart(cart.map(i =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        ))
      : setCart([...cart, { ...item, qty: 1 }]);
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const placeOrder = () => {
    if (cart.length === 0) return Alert.alert("Add items first");

    axios.post(`${BASE_URL}/api/orders`, { items: cart, total });

    setOrdersByTable(prev => ({
      ...prev,
      [table]: [...(prev[table] || []), { items: cart, total }]
    }));

    setTableAmounts(prev => ({
      ...prev,
      [table]: (prev[table] || 0) + total
    }));

    setCart([]);
    onBack();
    Alert.alert("Order placed ✅", `Table ${table} | ₹${total}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack}>
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>
        <Text style={styles.title}>Table {table}</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Meal Type */}
      <View style={styles.row}>
        {["breakfast", "lunch", "dinner"].map(m => (
          <TouchableOpacity
            key={m}
            style={[styles.filterBtn, mealFilter === m && styles.active]}
            onPress={() => setMealFilter(m)}
          >
            <Text style={styles.filterText}>
              {m.charAt(0).toUpperCase() + m.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Veg / Non-Veg */}
      <View style={styles.row}>
        {["veg", "nonveg"].map(t => (
          <TouchableOpacity
            key={t}
            style={[styles.filterBtn, typeFilter === t && styles.active]}
            onPress={() => setTypeFilter(t)}
          >
            <Text style={styles.filterText}>
              {t === "veg" ? "Veg" : "Non-Veg"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Menu List */}
      <FlatList
        data={menu.filter(
          i =>
            i.mealType?.toLowerCase() === mealFilter &&
            i.type?.toLowerCase() === typeFilter
        )}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image
              source={{ uri: `data:image/jpeg;base64,${item.image}` }}
              style={styles.img}
            />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>₹{item.price}</Text>
            </View>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => addItem(item)}
            >
              <Ionicons name="add" color="#fff" size={18} />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.total}>₹{total}</Text>
        <TouchableOpacity style={styles.orderBtn} onPress={placeOrder}>
          <Text style={styles.orderText}>Place Order</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F7EFE6", padding: 14 },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  title: { flex: 1, textAlign: "center", fontSize: 20, fontWeight: "700" },

  row: { flexDirection: "row", justifyContent: "center", marginVertical: 6 },
  filterBtn: {
    borderWidth: 1,
    borderColor: "#7A1E1E",
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginHorizontal: 4
  },
  active: { backgroundColor: "#7A1E1E" },
  filterText: { fontWeight: "700", color: "#000" },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10
  },
  img: { width: 60, height: 60, borderRadius: 10 },
  name: { fontSize: 16, fontWeight: "700" },
  price: { fontSize: 14, color: "#666" },

  addBtn: {
    backgroundColor: "#7A1E1E",
    height: 36,
    width: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center"
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8
  },
  total: { fontSize: 18, fontWeight: "700" },
  orderBtn: {
    backgroundColor: "#7A1E1E",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 14
  },
  orderText: { color: "#fff", fontWeight: "700" }
});