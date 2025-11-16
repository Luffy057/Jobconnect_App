import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    // Check against registered users
    const existingUsers = await AsyncStorage.getItem("users");
    let users = [];
    try {
      users = existingUsers ? JSON.parse(existingUsers) : [];
    } catch (e) {
      users = [];
    }

    const user = users.find(u => u.email === email.trim().toLowerCase() && u.password === password);

    if (user) {
      // Store current user session
      await AsyncStorage.setItem("currentUser", JSON.stringify(user));
      Alert.alert("Welcome!", `Login successful 🎉`);
      router.push("/landing");
    } else {
      // Fallback to demo credentials
      if (email === "davidroshanjr5@gmail.com" && password === "Luffy2003@") {
        const demoUser = { id: "demo", name: "Demo User", email: email, createdAt: new Date().toISOString() };
        await AsyncStorage.setItem("currentUser", JSON.stringify(demoUser));
        Alert.alert("Welcome Demo User!", "Login successful 🎉");
        router.push("/landing");
      } else {
        Alert.alert("Invalid credentials", "Check your email or password.");
      }
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Luffy’s Connect 🏴‍☠️</Text>
      <Text style={styles.subtitle}>Employer ↔ Employee Link Portal</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        placeholderTextColor="#aaa"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        placeholderTextColor="#aaa"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.forgotButton} onPress={() => router.push("/authentication/forgot-password")}>
        <Text style={styles.hint}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.registerButton} onPress={() => router.push("/authentication/register")}>
        <Text style={styles.registerText}>Don't have an account? Register</Text>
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: {
    color: "#bbb",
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
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  hint: {
    color: "#5bc0be",
    marginTop: 15,
  },
  forgotButton: {
    padding: 10,
    marginTop: 15,
  },
  registerButton: {
    padding: 10,
    marginTop: 10,
  },
  registerText: {
    color: "#5bc0be",
  },
});
