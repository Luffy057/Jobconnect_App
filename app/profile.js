import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

export default function ProfileScreen() {
  const [user, setUser] = useState(null);
  const [applicationsCount, setApplicationsCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const loadProfile = async () => {
      // Load current user (in a real app, this would be from auth state)
      const currentUser = await AsyncStorage.getItem("currentUser");
      if (currentUser) {
        setUser(JSON.parse(currentUser));
      }

      // Load applications count
      const applications = await AsyncStorage.getItem("applications");
      if (applications) {
        try {
          const apps = JSON.parse(applications);
          setApplicationsCount(apps.length);
        } catch (e) {
          setApplicationsCount(0);
        }
      }
    };
    loadProfile();
  }, []);

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          onPress: async () => {
            await AsyncStorage.removeItem("currentUser");
            router.push("/authentication/login");
          },
        },
      ]
    );
  };

  const handleClearData = async () => {
    Alert.alert(
      "Clear Data",
      "This will clear all your applications and applied jobs. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          onPress: async () => {
            await AsyncStorage.removeItem("applications");
            await AsyncStorage.removeItem("appliedJobs");
            setApplicationsCount(0);
            Alert.alert("Success", "All data cleared.");
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <View style={styles.profileCard}>
        <Text style={styles.name}>{user?.name || "User"}</Text>
        <Text style={styles.email}>{user?.email || "user@example.com"}</Text>
        <Text style={styles.memberSince}>
          Member since: {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Recently"}
        </Text>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsTitle}>Your Stats</Text>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{applicationsCount}</Text>
          <Text style={styles.statLabel}>Applications Submitted</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/applications")}
      >
        <Text style={styles.buttonText}>View Applications</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ff6b6b" }]}
        onPress={handleClearData}
      >
        <Text style={styles.buttonText}>Clear All Data</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ff4d6d" }]}
        onPress={handleLogout}
      >
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0b132b",
    padding: 20,
    alignItems: "center",
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  profileCard: {
    backgroundColor: "#1c2541",
    borderRadius: 15,
    padding: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 20,
  },
  name: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  email: {
    color: "#ccc",
    fontSize: 16,
    marginBottom: 10,
  },
  memberSince: {
    color: "#888",
    fontSize: 14,
  },
  statsCard: {
    backgroundColor: "#1c2541",
    borderRadius: 15,
    padding: 20,
    width: "100%",
    marginBottom: 20,
  },
  statsTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    color: "#5bc0be",
    fontSize: 36,
    fontWeight: "bold",
  },
  statLabel: {
    color: "#ccc",
    fontSize: 14,
    marginTop: 5,
  },
  button: {
    backgroundColor: "#3a506b",
    padding: 15,
    borderRadius: 10,
    width: "90%",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
