import React, { useState } from "react";
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ScrollView 
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ApplyPage() {
  const router = useRouter();
  const { id } = useLocalSearchParams(); // Job ID from the route
  const [about, setAbout] = useState("");
  const [document, setDocument] = useState(null);
  const [loading, setLoading] = useState(false);

  // Pick document
  const pickDocument = async () => {
    const result = await DocumentPicker.getDocumentAsync({});
    if (result.type === "success") {
      setDocument(result);
    }
  };

  // Submit application
  const handleSubmit = async () => {
    if (!about.trim()) {
      Alert.alert("Error", "Please write something about yourself.");
      return;
    }
    // Save application details and mark job as applied
    setLoading(true);
    try {
      // Save applied job IDs (for quick checks on Landing)
      const existing = await AsyncStorage.getItem("appliedJobs");
      let appliedJobs = [];
      try {
        appliedJobs = existing ? JSON.parse(existing) : [];
        if (!Array.isArray(appliedJobs)) appliedJobs = [];
      } catch (e) {
        console.warn("appliedJobs parse failed, resetting to empty array", e);
        appliedJobs = [];
      }

      // Ensure id is a string
      const jobId = String(id);

      // Check if already applied
      if (appliedJobs.includes(jobId)) {
        Alert.alert("Notice", "You've already applied for this job.");
        setLoading(false);
        return;
      }

      appliedJobs.push(jobId);
      await AsyncStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

      // Also save full application details under 'applications' key
      const existingApps = await AsyncStorage.getItem("applications");
      let applications = [];
      try {
        applications = existingApps ? JSON.parse(existingApps) : [];
        if (!Array.isArray(applications)) applications = [];
      } catch (e) {
        console.warn("applications parse failed, resetting to empty array", e);
        applications = [];
      }

      const appEntry = {
        id: jobId,
        about: about.trim(),
        document: document ? { name: document.name, uri: document.uri || document.uri } : null,
        submittedAt: new Date().toISOString(),
      };
      applications.push(appEntry);
      await AsyncStorage.setItem("applications", JSON.stringify(applications));

      Alert.alert("✅ Successfully Applied", "Your application was submitted!");
      setAbout("");
      setDocument(null);

      // First try to go back (keeps history). If that doesn't navigate (web deep-link), replace to landing.
      try {
        router.back();
      } catch (e) {
        // fallback
        try {
          router.replace("/landing");
        } catch (err) {
          console.error("Navigation fallback failed", err);
        }
      }
    } catch (error) {
      console.error("Failed to save application", error);
      Alert.alert("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Apply for Job #{id}</Text>

      <Text style={styles.label}>Write about yourself:</Text>
      <TextInput
        style={styles.input}
        placeholder="Tell us about your skills, experience, etc."
        placeholderTextColor="#aaa"
        multiline
        value={about}
        onChangeText={setAbout}
      />

      <TouchableOpacity style={styles.uploadButton} onPress={pickDocument}>
        <Text style={styles.uploadText}>
          {document ? `📄 ${document.name}` : "📎 Upload Resume or Document"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.submitButton, loading && { opacity: 0.7 }]}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.submitText}>{loading ? "Submitting..." : "Submit Application"}</Text>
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
  label: {
    color: "#fff",
    fontSize: 16,
    alignSelf: "flex-start",
    marginBottom: 5,
  },
  input: {
    width: "100%",
    backgroundColor: "#1c2541",
    color: "#fff",
    borderRadius: 10,
    padding: 15,
    minHeight: 120,
    marginBottom: 15,
    textAlignVertical: "top",
  },
  uploadButton: {
    backgroundColor: "#3a506b",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  uploadText: {
    color: "#fff",
    fontWeight: "bold",
  },
  submitButton: {
    backgroundColor: "#00b894",
    padding: 15,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
  },
  submitText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
