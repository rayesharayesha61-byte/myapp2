
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ImageBackground } from "react-native";
export default function ForgotPassword({ onBack, onNext }) {
  const [email, setEmail] = useState("");


  const sendOTP = async () => {
    if (!email) {
      alert("Please enter your email");
      return;
    }

    try {
      const res = await fetch(
        "http://192.168.29.155:5000/api/forgot-password/send-otp",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email })
        }
      );
//  try {
//       const res = await fetch(
//         "https://hotel-backend-cslj.onrender.com",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ email })
//         }
//       );
      const data = await res.json();

      if (res.ok) {
        alert(data.message);

      
        onNext(email);

      } else {
        alert("Failed to send OTP: " + data.message);
      }
    } catch (err) {
      alert("Error sending OTP: " + err.message);
    }
  };

 return (
  <ImageBackground
    source={require("../assets/bg2.jpg")} 
    style={styles.bg}
    resizeMode="cover"
  >
    {/* Maroon shadow overlay */}
    <View style={styles.overlay}>

      <View style={styles.container}>
        {/* Header */}
       
        <View style={styles.header}>
          <Ionicons name="business" size={47} color="#ffc107" />
          <Text style={styles.appTitle}>Hotel Management</Text>
        </View>

        <Text style={styles.title}>Forgot Password</Text>
        <Text style={styles.subtitle}>
          Enter your registered email to receive OTP
        </Text>

        {/* Card */}
        <View style={styles.card}>
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={22} color="#e0a800" />
            <TextInput
              placeholder="Email Address"
              placeholderTextColor="#777"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>

          <TouchableOpacity style={styles.btn} onPress={sendOTP}>
            <Text style={styles.btnText}>Send OTP</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onBack}>
          <Text style={styles.back}>Back to Login</Text>
        </TouchableOpacity>
      </View>

    </View>
  </ImageBackground>
);
}

const styles = StyleSheet.create({
  bg: {
    flex: 1
  },

  
  overlay: {
    flex: 1,
    // backgroundColor: "rgba(85, 0, 0, 0.65)"
    backgroundColor:"rgba(0,0,0,0.37)"
  },

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },

  header: {
    alignItems: "center",
    marginBottom: 25
  },

  appTitle: {
    color: "#fdc211",
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 6,
    textAlign:"center"
  },

  title: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8
  },

  subtitle: {
    color: "#fff",
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9
  },

  card: {
    backgroundColor: "rgba(85, 0, 0, 0.65)",
    borderRadius: 18,
    padding: 20,
    marginBottom: 30
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 55,
    marginBottom: 18
  },

  input: {
    flex: 1,
    paddingHorizontal: 10
  },

  btn: {
    backgroundColor: "#fdc211",
    padding: 16,
    borderRadius: 30
  },

  btnText: {
    color: "#000",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16
  },

  back: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16
  }
});