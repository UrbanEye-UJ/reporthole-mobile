import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SignInScreen({ navigation }: any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        
        {/* Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="alert-circle-outline" size={40} color="#2D5BFF" />
        </View>

        {/* Title */}
        <Text style={styles.title}>Sign In</Text>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={18} color="#888" />
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={18} color="#888" />
          <TextInput
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Sign In Button */}
        <TouchableOpacity
          style={styles.signInButton}
          onPress={() => navigation.replace("Dashboard")}
        >
          <Text style={styles.signInText}>Sign In</Text>
        </TouchableOpacity>

        {/* Sign Up Link */}
        <Text style={styles.signupText}>
          Don’t have an account?{" "}
          <Text
            style={styles.signupLink}
            onPress={() => navigation.navigate("SignUp")}
          >
            Sign Up
          </Text>
        </Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDEDED",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#F5F5F5",
    borderRadius: 12,
    padding: 20,
    elevation: 4,
  },

  iconContainer: {
    alignSelf: "center",
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#DCE6FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },

  title: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 20,
  },

  label: {
    fontSize: 13,
    color: "#555",
    marginBottom: 5,
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderRadius: 8,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#DDD",
    marginBottom: 15,
  },

  input: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
  },

  signInButton: {
    backgroundColor: "#2D5BFF",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 5,
  },

  signInText: {
    color: "#FFF",
    fontWeight: "600",
    fontSize: 15,
  },

  signupText: {
    textAlign: "center",
    marginTop: 15,
    fontSize: 13,
    color: "#555",
  },

  signupLink: {
    color: "#2D5BFF",
    fontWeight: "600",
  },

  demoBox: {
    marginTop: 20,
    backgroundColor: "#E3EAF7",
    padding: 12,
    borderRadius: 8,
  },

  demoTitle: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 5,
    color: "#333",
  },

  demoText: {
    fontSize: 12,
    color: "#333",
  },
});