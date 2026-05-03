import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function LoadingScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      
      {/* Icon Circle */}
      <View style={styles.iconContainer}>
        <Ionicons name="alert-circle-outline" size={60} color="#2D5BFF" />
      </View>

      {/* App Title */}
      <Text style={styles.title}>RoadReport</Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>
        Report road issues in your area and help improve infrastructure for everyone
      </Text>

      {/* Buttons */}
      <TouchableOpacity
        style={styles.signInButton}
        onPress={() => navigation.navigate("SignIn")}
      >
        <Text style={styles.signInText}>Sign In</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.createAccountButton}
        onPress={() => navigation.navigate("SignUp")}
      >
        <Text style={styles.createAccountText}>Create Account</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2D5BFF",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
  },

  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#E6E6E6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 30,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#E0E0E0",
    textAlign: "center",
    marginBottom: 50,
    lineHeight: 20,
  },

  signInButton: {
    width: "100%",
    backgroundColor: "#E6E6E6",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },

  signInText: {
    color: "#2D5BFF",
    fontWeight: "600",
    fontSize: 16,
  },

  createAccountButton: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#FFFFFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  createAccountText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
});