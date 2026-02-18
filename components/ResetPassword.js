
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { ImageBackground } from "react-native";
export default function ResetPassword({ email, onSuccess }) {
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 

  const resetPassword = async () => {
    if (!otp || !newPassword) {
      alert("Please fill all fields");
      return;
    }
 
    try {
      await axios.post(
        "http://192.168.29.155:5000/api/forgot-password/reset-password",
        {
          email,
          otp: otp.trim(),
          newPassword: newPassword.trim()
        }
      );
    // try {
    //   await axios.post(
    //     "https://hotel-backend-cslj.onrender.com",
    //     {
    //       email,
    //       otp: otp.trim(),
    //       newPassword: newPassword.trim()
    //     }
    //   );

      alert("Password reset successful");
      onSuccess(); // back to Login
    } catch (err) {
      alert("Reset failed");
    }
  };

 return (
  <ImageBackground
    source={require("../assets/bg3.jpg")} 
    style={styles.bg}
    resizeMode="cover"
  > 
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="business" size={44} color="#e0a800" />
        <Text style={styles.appTitle}>Hotel Management</Text>
      </View>

      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>
        Enter the OTP sent to your email and your new password
      </Text>

      <View style={styles.card}>
        {/* OTP Input */}
        <View style={styles.inputBox}>
          <Ionicons name="key-outline" size={22} color="#e0a800" />
          <TextInput
            placeholder="OTP"
            placeholderTextColor="#999"
            style={styles.input}
            value={otp}
            onChangeText={setOtp}
            keyboardType="number-pad"
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputBox}>
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons
              name={showPassword ? "eye-outline" : "eye-off-outline"}
              size={22}
              color="#e0a800"
            />
          </TouchableOpacity>

          <TextInput
            placeholder="New Password"
            placeholderTextColor="#999"
            style={styles.input}
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry={!showPassword}
          />
        </View>

        <TouchableOpacity style={styles.btn} onPress={resetPassword}>
          <Text style={styles.btnText}>Reset Password</Text>
        </TouchableOpacity>
      </View>
    </View>
  </ImageBackground>
);
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,

  },

  container: {
    flex: 1,
        backgroundColor:"rgba(0,0,0,0.37)",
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
    marginTop: 6
  },

  title: {
    color: "#f5e6c8",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8
  },

  subtitle: {
    color: "#f5e6c8",
    textAlign: "center",
    marginBottom: 30,
    opacity: 0.9
  },

  card: {
   backgroundColor: "rgba(85, 0, 0, 0.65)",
    borderRadius: 18,
    padding: 20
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
    backgroundColor: "#e0a800",
    padding: 15,
    borderRadius: 30
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16
  }
});