import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

const jobs = [
  { id: "1", title: "Frontend Developer", company: "TechCorp Inc." },
  { id: "2", title: "Backend Engineer", company: "DataFlow Systems" },
  { id: "3", title: "Project Manager", company: "Innovate Solutions" },
  { id: "4", title: "UI/UX Designer", company: "Creative Studios" },
  { id: "5", title: "Data Scientist", company: "AI Solutions" },
  { id: "6", title: "DevOps Engineer", company: "CloudTech" },
];

export default function ApplicationsScreen() {
  const [applications, setApplications] = useState([]);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      // Load current user
      const currentUser = await AsyncStorage.getItem("currentUser");
      if (currentUser) {
        setUser(JSON.parse(currentUser));
      }

      // Load applications
      const storedApps = await AsyncStorage.getItem("applications");
      if (storedApps) {
        try {
          const apps = JSON.parse(storedApps);
          setApplications(apps);
        } catch (e) {
          console.warn("Failed to parse applications", e);
          setApplications([]);
        }
      }
    };
    loadData();
  }, []);

  const getJobTitle = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    return job ? job.title : `Job ${jobId}`;
  };

  const getJobCompany = (jobId) => {
    const job = jobs.find(j => j.id === jobId);
    return job ? job.company : "Unknown Company";
  };

  const handleClearApplications = async () => {
    Alert.alert(
      "Clear Applications",
      "Are you sure you want to clear all your applications?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem("applications");
            await AsyncStorage.removeItem("appliedJobs");
            setApplications([]);
            Alert.alert("Success", "All applications cleared.");
          },
        },
      ]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>📄 Your Applications</Text>

      {user && (
        <View style={styles.userCard}>
          <Text style={styles.welcomeText}>Welcome back, {user.name}!</Text>
          <Text style={styles.accountStatus}>Account Status: ✅ Verified</Text>
        </View>
      )}

      {applications.length === 0 ? (
        <Text style={styles.text}>You haven't applied for any jobs yet.</Text>
      ) : (
        applications.map((app, index) => (
          <View key={index} style={styles.card}>
            <Text style={styles.jobTitle}>{getJobTitle(app.id)}</Text>
            <Text style={styles.company}>{getJobCompany(app.id)}</Text>
            <Text style={styles.about}>About: {app.about}</Text>
            {app.document && (
              <Text style={styles.document}>📎 Document: {app.document.name}</Text>
            )}
            <Text style={styles.date}>📅 Submitted: {new Date(app.submittedAt).toLocaleString()}</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>⏳ Under Review</Text>
            </View>
          </View>
        ))
      )}

      {applications.length > 0 && (
        <TouchableOpacity style={styles.clearButton} onPress={handleClearApplications}>
          <Text style={styles.clearButtonText}>Clear All Applications</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.profileButton}
        onPress={() => router.push("/profile")}
      >
        <Text style={styles.profileButtonText}>View Profile</Text>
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
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  userCard: {
    backgroundColor: "#1c2541",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  welcomeText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  accountStatus: {
    color: "#5bc0be",
    fontSize: 14,
    marginTop: 5,
  },
  text: {
    color: "#bbb",
    marginVertical: 10,
  },
  card: {
    backgroundColor: "#1c2541",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    width: "100%",
  },
  jobTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  company: {
    color: "#5bc0be",
    fontSize: 14,
    marginTop: 2,
  },
  about: {
    color: "#ccc",
    marginTop: 8,
  },
  document: {
    color: "#5bc0be",
    marginTop: 5,
  },
  date: {
    color: "#888",
    fontSize: 12,
    marginTop: 5,
  },
  statusBadge: {
    backgroundColor: "#ffa726",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    alignSelf: "flex-start",
    marginTop: 10,
  },
  statusText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold",
  },
  clearButton: {
    backgroundColor: "#ff6b6b",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    width: "90%",
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  profileButton: {
    backgroundColor: "#3a506b",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    width: "90%",
    alignItems: "center",
  },
  profileButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
