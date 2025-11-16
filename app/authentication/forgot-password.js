import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  const handleResetPassword = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email address.");
      return;
    }

    // Check if user exists
    const existingUsers = await AsyncStorage.getItem("users");
    let users = [];
    try {
      users = existingUsers ? JSON.parse(existingUsers) : [];
    } catch (e) {
      users = [];
    }

    const user = users.find(u => u.email === email.trim().toLowerCase());
    if (!user) {
      Alert.alert("Error", "No account found with this email address.");
      return;
    }

    // In a real app, this would send an email
    Alert.alert(
      "Password Reset",
      "If an account with this email exists, a password reset link has been sent. Check your email.",
      [{ text: "OK", onPress: () => router.push("/authentication/login") }]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reset Password</Text>
      <Text style={styles.subtitle}>Enter your email to receive reset instructions</Text>

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TouchableOpacity style={styles.button} onPress={handleResetPassword}>
        <Text style={styles.buttonText}>Send Reset Link</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.linkButton}
        onPress={() => router.push("/authentication/login")}
      >
        <Text style={styles.linkText}>Back to Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b132b",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    color: "#bbb",
    textAlign: "center",
    marginBottom: 30,
  },
  input: {
    width: "90%",
    backgroundColor: "#1c2541",
    color: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  button: {
    width: "90%",
    backgroundColor: "#3a506b",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  linkButton: {
    padding: 10,
    marginTop: 20,
  },
  linkText: {
    color: "#5bc0be",
  },
});
