
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
export default function HelpSupport({ onBack }) {
  return (
    <SafeAreaView style={styles.safe}>
      <Header title="Help & Support" onBack={onBack} />
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.contactTitle}>Contact Us</Text>
          <Text style={styles.contactText}>📞 Phone: 9876543210</Text>
          <Text style={styles.contactText}>📧 Email: support@restaurant.com</Text>
        </View>

        {/* <View style={styles.card}>
          <Text style={styles.contactTitle}>FAQs</Text>
          <Text style={styles.contactText}>
            • How do I update my profile?  
            • How can I reset my password?  
            • How do I check my shift schedule?
          </Text>
        </View> */}

        <View style={styles.card}>
          <Text style={styles.contactTitle}>Support Instructions</Text>
          <Text style={styles.contactText}>
            If you face any issues while using the app, please contact our support team via phone or email.  
            Make sure to provide your staff ID and details about the problem for faster assistance.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const Header = ({ title, onBack }) => (
  <View style={styles.header}>
    <Ionicons name="arrow-back" size={24} color="#fff" onPress={onBack} />
    <Text style={styles.headerText}>{title}</Text>
  </View>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f8f1e7" },

  header: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#7b2d2d",
    alignItems: "center"
  },
  headerText: { color: "#fff", fontSize: 18, fontWeight: "600", marginLeft: 12 },

  content: { padding: 16 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3
  },

  contactTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
    color: "#7b2d2d"
  },

  contactText: {
    fontSize: 15,
    color: "#333",
    lineHeight: 22
  }
});