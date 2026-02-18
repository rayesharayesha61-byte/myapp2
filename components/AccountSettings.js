
import React from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

export default function AccountSettings({ onBack }) {
  const steps = [
    {
      title: "Register",
      description: "Sign up as a supplier by providing your basic information and verifying your email."
    },
    {
      title: "Set Up Your Menu",
      description: "Add your menu items, prices, and images so customers can see your offerings."
    },
    {
      title: "Accept Orders",
      description: "Receive order notifications in real-time and confirm them from the app."
    },
    {
      title: "Prepare & Deliver",
      description: "Prepare the order and coordinate with delivery personnel for timely delivery."
    },
    {
      title: "Track Earnings",
      description: "Check your earnings and performance in the dashboard."
    }
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header with back arrow */}
        <View style={styles.headerContainer}>
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <Ionicons name="arrow-back" size={28} color="#7A1E1E" />
          </TouchableOpacity>
          <Text style={styles.headerText}>How It Works</Text>
        </View>

        {steps.map((step, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.stepNumber}>Step {index + 1}</Text>
            <Text style={styles.stepTitle}>{step.title}</Text>
            <Text style={styles.stepDescription}>{step.description}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF8F0"
  },
  container: {
    padding: 20
  },
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20
  },
  backButton: {
    padding: 5,
    marginRight: 10
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#7A1E1E",
  },
  card: {
    backgroundColor: "#FFF5E5",
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#7A1E1E",
    marginBottom: 5
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10
  },
  stepDescription: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22
  }
});