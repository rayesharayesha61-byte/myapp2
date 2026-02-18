
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ImageBackground
} from "react-native";
import axios from "axios";

const BASE_URL = "http://192.168.29.155:5000";
// const BASE_URL = "https://hotel-backend-cslj.onrender.com";
export default function TotalSalesDashboard({ onBack }) {
  const [daily, setDaily] = useState(0);
  const [monthly, setMonthly] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${BASE_URL}/api/sales/daily`),
      axios.get(`${BASE_URL}/api/sales/monthly`)
    ])
      .then(([dailyRes, monthlyRes]) => {
        setDaily(dailyRes.data.total || 0);
        setMonthly(monthlyRes.data.total || 0);
      })
      .catch(err => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  return (

    <ImageBackground
      source={require("../assets/bg_dashboard.jpg")} 
      style={styles.container}
      resizeMode="cover"
    >   
      <Text style={styles.title}>Sales Dashboard</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#e0a800" />
      ) : (
        <>
          <View style={styles.card}>
            <Text style={styles.label}>Today Sales</Text>
            <Text style={styles.value}>₹ {daily}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.label}>Monthly Sales</Text>
            <Text style={styles.value}>₹ {monthly}</Text>
          </View>
        </>
      )}

      <Text style={styles.back} onPress={onBack}>⬅ Back</Text>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    
  },
  
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#f5e6c8",
    marginBottom: 20
  },
  card: {
    backgroundColor: "rgba(189, 150, 33, 0.45)", 
    padding: 25,
    borderRadius: 12,
    marginBottom: 15,
    width: "80%",
    alignItems: "center"
  },
  label: {
    fontSize: 18,
    color: "#fff"
  },
  value: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff"
  },
  back: {
    color: "#f5e6c8",
    marginTop: 30
  }
});