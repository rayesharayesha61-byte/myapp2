
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";
import { Ionicons as Icon } from "@expo/vector-icons";
import axios from "axios";
import { ImageBackground } from "react-native";
export default function Login({ onLogin, onForgot }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // const login = async () => {
  //   try {
  //     const res = await axios.post(
  //       "http://192.168.29.155:5000/api/auth/login",
  //       { email, password }
  //     );
  //     onLogin(res.data.role);
  //   } 
  //   catch {
  //     alert("Invalid Login");
  //   }
   
  // };
 
const login = async () => {
  try {
    const res = await axios.post(
      "http://192.168.29.155:5000/api/auth/login",
      { email, password }
    );
// const login = async () => {
//   try {
//     const res = await axios.post(
//       "https://hotel-backend-cslj.onrender.com",
//       { email, password }
//     );
    // ✅ Success
    console.log("LOGIN SUCCESS:", res.data);
    onLogin(res.data.role);

  } catch (error) {
    // 👇 REAL error message from backend
    if (error.response) {
      alert(error.response.data.message);
    } else {
      alert("Server not reachable");
    }
  }
};
  return (
  <ImageBackground
    source={require("../assets/bg.jpg")} 
    style={styles.bg}
    resizeMode="cover"
  >
    {/* Maroon shadow overlay */}
    <View style={styles.overlay}>

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Icon name="business" size={42} color="#fdc211" />
          <Text style={styles.title}>Hotel Management</Text>
          <Text style={styles.subtitle}>Welcome Back!</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>
          {/* Email */}
          <View style={styles.inputBox}>
            <Icon name="mail-outline" size={22} color="#e0a800" />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#666"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password */}
          <View style={styles.inputBox}>
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Icon
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={22}
                color="#e0a800"
              />
            </TouchableOpacity>

            <TextInput
              placeholder="Password"
              placeholderTextColor="#666"
              secureTextEntry={!showPassword}
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />
          </View>

          <TouchableOpacity onPress={onForgot}>
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btn} onPress={login}>
            <Text style={styles.btnText}>LOGIN</Text>
          </TouchableOpacity>
        </View>

        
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
    // backgroundColor: "rgba(83, 20, 20, 0.65)" // maroon shadow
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

  title: {
    color: "#fdc211",
    fontSize: 30,
    fontWeight: "bold"
  },

  subtitle: {
    color: "#fff",
    fontSize: 20,
    marginTop: 6
  },

  card: {
    backgroundColor: "rgba(85, 0, 0, 0.65)",
    borderRadius: 18,
    padding: 20
  },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 15,
    height: 55,
    backgroundColor: "#fff"
  },

  input: {
    flex: 1,
    paddingHorizontal: 10
  },

  forgot: {
    color: "#ffc107",
    textAlign: "right",
    marginBottom: 20
  },

  btn: {
    backgroundColor: "#ffc107",
    padding: 16,
    borderRadius: 30
  },

  btnText: {
    color: "#000",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16
  },

  footer: {
    color: "#fff",
    textAlign: "center",
    marginTop: 25,
    fontSize: 15
  }
});