
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";
import { SafeAreaView } from "react-native-safe-area-context";
import { ImageBackground } from "react-native";
const BASE_URL = "http://192.168.29.155:5000";
// const BASE_URL = "https://hotel-backend-cslj.onrender.com";
export default function AdminMenu({ onBack, onSupplier }) {
  const [menu, setMenu] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const [type, setType] = useState("veg");          // veg | nonveg
  const [mealType, setMealType] = useState("breakfast"); // breakfast | lunch | dinner

  const fetchMenu = async () => {
    const res = await axios.get(`${BASE_URL}/menu`);
    setMenu(res.data);
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      base64: true,
      quality: 0.6
    });
    if (!result.canceled) {
      setImage(result.assets[0].base64);
    }
  };

  const addItem = async () => {
    if (!name || !price || !image) {
      Alert.alert("Fill all fields");
      return;
    }

    await axios.post(`${BASE_URL}/menu`, {
      name,
      price,
      image,
      type,
      mealType
    });

    setName("");
    setPrice("");
    setImage(null);
    setType("veg");
    setMealType("breakfast");

    fetchMenu();
  };

  const deleteItem = async (id) => {
    await axios.delete(`${BASE_URL}/menu/${id}`);
    fetchMenu();
  };

  return (
  <SafeAreaView style={{ flex: 1 }}>
  <ImageBackground
    source={require("../assets/slider3.jpg")} 
    style={{ flex: 1 }}
    resizeMode="cover"
  >
    <View style={styles.container}>
        <Text style={styles.title}>Admin Menu</Text>

        <TextInput
          style={styles.input}
          placeholder="Item name"
          value={name}
          onChangeText={setName}
        />

        <TextInput
          style={styles.input}
          placeholder="Price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
        />

        {/* Meal Type */}
        <View style={styles.row}>
          {["breakfast", "lunch", "dinner"].map(m => (
            <TouchableOpacity
              key={m}
              style={[styles.typeBtn, mealType === m && styles.typeSelected]}
              onPress={() => setMealType(m)}
            >
              <Text style={[
                styles.typeText,
                mealType === m && { color: "#fff" }
              ]}>
                {m.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Veg / Non-Veg */}
        <View style={styles.row}>
          {["veg", "nonveg"].map(t => (
            <TouchableOpacity
              key={t}
              style={[styles.typeBtn, type === t && styles.typeSelected]}
              onPress={() => setType(t)}
            >
              <Text style={[
                styles.typeText,
                type === t && { color: "#fff" }
              ]}>
                {t === "veg" ? "Veg" : "Non-Veg"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.btnDark} onPress={pickImage}>
          <Text style={styles.btnText}>Pick Image</Text>
        </TouchableOpacity>

        {image && (
          <Image
            source={{ uri: `data:image/jpeg;base64,${image}` }}
            style={styles.preview}
          />
        )}

        <TouchableOpacity style={styles.btnMain} onPress={addItem}>
          <Text style={styles.btnText}>Add Item</Text>
        </TouchableOpacity>

        <View style={styles.row}>
          <TouchableOpacity style={styles.btnOutline} onPress={onSupplier}>
            <Text style={styles.outlineText}>Supplier View</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnOutline} onPress={onBack}>
            <Text style={styles.outlineText}>Back</Text>
          </TouchableOpacity>
        </View>

        {/* Menu List */}
        <FlatList
          data={menu}
          keyExtractor={(i) => i.id.toString()}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: `data:image/jpeg;base64,${item.image}` }}
                style={styles.cardImg}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>
                  {item.name} ({item.mealType} / {item.type})
                </Text>
                <Text style={styles.price}>₹{item.price}</Text>
              </View>
              <TouchableOpacity onPress={() => deleteItem(item.id)}>
                <Text style={styles.delete}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
     </View>
  </ImageBackground>
</SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 16},
  title: { fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 14, color: "#7A1E1E" },

  input: { backgroundColor: "#fff", borderRadius: 10, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: "#ddd" },

  row: { flexDirection: "row", justifyContent: "center", marginBottom: 8 },

  typeBtn: { borderWidth: 1, borderColor: "#7A1E1E", padding: 8, borderRadius: 10, marginHorizontal: 4 },
  typeSelected: { backgroundColor: "#7A1E1E" },
  typeText: { fontWeight: "700", color: "#7A1E1E" },

  btnMain: { backgroundColor: "#7A1E1E", padding: 14, borderRadius: 10, alignItems: "center", marginBottom: 10 },
  btnDark: { backgroundColor: "#7A1E1E", padding: 12, borderRadius: 10, alignItems: "center", marginBottom: 10 },
  btnText: { color: "#fff", fontWeight: "700" },

  btnOutline: { borderWidth: 1, borderColor: "#7A1E1E", padding: 10, borderRadius: 10, width: "48%", alignItems: "center" },
  outlineText: { color: "#7A1E1E", fontWeight: "700" },

  preview: { width: 90, height: 90, borderRadius: 12, alignSelf: "center", marginBottom: 10 },

  card: { flexDirection: "row", backgroundColor: "#fff", padding: 12, borderRadius: 14, marginBottom: 10, alignItems: "center", elevation: 3 },
  cardImg: { width: 60, height: 60, borderRadius: 10, marginRight: 12 },
  name: { fontSize: 15, fontWeight: "600" },
  price: { fontSize: 14, color: "#555" },
  delete: { color: "#E53935", fontWeight: "700" }
});