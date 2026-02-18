
import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Profile({
  onBack,
  onAccount,
  onEarnings,
  onHelp,
  onLogout
}) {
  const [avatar, setAvatar] = useState("https://i.pravatar.cc/300");
  const [name, setName] = useState("Rahul Kumar");
  const [editingName, setEditingName] = useState(false);

  
  useEffect(() => {
    const loadData = async () => {
      const savedAvatar = await AsyncStorage.getItem('avatar');
      if (savedAvatar) setAvatar(savedAvatar);

      const savedName = await AsyncStorage.getItem('name');
      if (savedName) setName(savedName);
    };
    loadData();
  }, []);

  
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert(
        "Permission denied",
        "Allow access to your gallery to change profile picture"
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setAvatar(uri);
      await AsyncStorage.setItem('avatar', uri); 
    }
  };

  //  Save edited name
  const saveName = async (newName) => {
    setName(newName);
    setEditingName(false);
    await AsyncStorage.setItem('name', newName); 
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Ionicons name="arrow-back" size={24} color="#7A2E2E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Profile</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <TouchableOpacity onPress={pickImage}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            <View style={styles.editIcon}>
              <Ionicons name="pencil" size={16} color="#FFF" />
            </View>
          </TouchableOpacity>

          {editingName ? (
            <TextInput
              value={name}
              onChangeText={setName}
              onSubmitEditing={() => saveName(name)}
              style={styles.nameInput}
              autoFocus
            />
          ) : (
            <TouchableOpacity onPress={() => setEditingName(true)}>
              <Text style={styles.name}>{name}</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.role}>Staff Member</Text>
        </View>

        {/* Menu List */}
        <View style={styles.menu}>
          <MenuItem icon="settings" text="How it Works" onPress={onAccount} />
          {/* <MenuItem icon="bar-chart" text="Earnings Report" onPress={onEarnings} /> */}
          <MenuItem icon="help-circle" text="Help & Support" onPress={onHelp} />
          <MenuItem icon="log-out" text="Logout" onPress={onLogout} danger />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* Menu Item Component */
const MenuItem = ({ icon, text, danger, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <Ionicons name={icon} size={22} color={danger ? "#C0392B" : "#7A2E2E"} />
    <Text style={[styles.menuText, danger && { color: "#C0392B" }]}>
      {text}
    </Text>
  </TouchableOpacity>
);

/* Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF7F0" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16
  },
  headerTitle: { fontSize: 20, fontWeight: "700", color: "#7A2E2E" },
  profileCard: {
    backgroundColor: "#FFF",
    marginHorizontal: 16,
    paddingVertical: 24,
    alignItems: "center",
    borderRadius: 16,
    elevation: 4,
    marginVertical: 20
  },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#7A2E2E",
    borderRadius: 12,
    padding: 4
  },
  name: { fontSize: 22, fontWeight: "700", color: "#4B2A2A" },
  nameInput: {
    fontSize: 22,
    fontWeight: "700",
    color: "#4B2A2A",
    borderBottomWidth: 1,
    borderBottomColor: "#7A2E2E",
    textAlign: "center",
    width: 180
  },
  role: { fontSize: 14, color: "#8C6B5A", marginTop: 4 },
  menu: {
    backgroundColor: "#FFF",
    margin: 16,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 2
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#F0E5DE"
  },
  menuText: {
    marginLeft: 14,
    fontSize: 16,
    color: "#4B2A2A",
    fontWeight: "500"
  }
});