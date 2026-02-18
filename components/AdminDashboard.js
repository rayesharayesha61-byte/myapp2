
import React from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  MaterialIcons,
  FontAwesome5,
  Entypo,
  Feather
} from "@expo/vector-icons";

export default function AdminDashboard({
  onMenu,
  onStaff,
  onSales,
  onAnalysis
}) {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ImageBackground
        source={require("../assets/img.jpg")} 
        style={{ flex: 1 }}
        resizeMode="cover"
      >
        {/* overlay for readability */}
        <View style={styles.overlay}>
          <ScrollView showsVerticalScrollIndicator={false}>
            <Text style={styles.title}>Admin Dashboard</Text>

            {/* Menu Card */}
            <TouchableOpacity style={styles.card} onPress={onMenu}>
              <MaterialIcons name="restaurant-menu" size={40} color="#fff" />
              <Text style={styles.cardText}>Menu Add / Edit / Delete</Text>
            </TouchableOpacity>

            {/* Staff & Table */}
            <TouchableOpacity style={styles.card} onPress={onStaff}>
              <FontAwesome5 name="users-cog" size={40} color="#fff" />
              <Text style={styles.cardText}>
                Staff & Table Management
              </Text>
            </TouchableOpacity>

            {/* Sales */}
            <TouchableOpacity style={styles.card} onPress={onSales}>
              <Feather name="bar-chart-2" size={40} color="#fff" />
              <Text style={styles.cardText}>
                Total Sales Dashboard
              </Text>
            </TouchableOpacity>

            {/* Analysis */}
            <TouchableOpacity style={styles.card} onPress={onAnalysis}>
              <Entypo name="line-graph" size={40} color="#fff" />
              <Text style={styles.cardText}>
                Item-wise Sales Analysis
              </Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
   
    padding: 20,
      backgroundColor:"rgba(0,0,0,0.37)"
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#e0a800",
    textAlign: "center",
    marginBottom: 30
  },
  card: {
    // backgroundColor: "#e0a800",
     backgroundColor: "rgba(85, 0, 0, 0.65)",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    elevation: 5
  },
  cardText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 20,
    flexShrink: 1
  }
});