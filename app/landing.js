import React, { useState, useCallback, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useFocusEffect } from "@react-navigation/native";

const { width } = Dimensions.get('window');

const jobs = [
  {
    id: "1",
    title: "Frontend Developer",
    category: "Tech Jobs",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    salary: "$80k-120k",
    featured: true
  },
  {
    id: "2",
    title: "Backend Engineer",
    category: "Tech Jobs",
    company: "DataFlow Systems",
    location: "New York, NY",
    salary: "$90k-140k",
    featured: false
  },
  {
    id: "3",
    title: "Project Manager",
    category: "Top Jobs",
    company: "Innovate Solutions",
    location: "Austin, TX",
    salary: "$70k-100k",
    featured: true
  },
  {
    id: "4",
    title: "UI/UX Designer",
    category: "Top Jobs",
    company: "Creative Studios",
    location: "Los Angeles, CA",
    salary: "$65k-95k",
    featured: false
  },
  {
    id: "5",
    title: "Data Scientist",
    category: "Tech Jobs",
    company: "AI Solutions",
    location: "Seattle, WA",
    salary: "$100k-150k",
    featured: true
  },
  {
    id: "6",
    title: "DevOps Engineer",
    category: "Tech Jobs",
    company: "CloudTech",
    location: "Remote",
    salary: "$95k-135k",
    featured: false
  }
];

export default function LandingScreen() {
  const router = useRouter();
  const [appliedJobs, setAppliedJobs] = useState([]);

  // Load applied jobs from AsyncStorage when screen is focused
  useFocusEffect(
    useCallback(() => {
      const loadAppliedJobs = async () => {
        const storedJobs = await AsyncStorage.getItem("appliedJobs");
        if (storedJobs) setAppliedJobs(JSON.parse(storedJobs));
      };
      loadAppliedJobs();
    }, [])
  );

  // Also load on mount to support web where focus effects may not fire the same way
  useEffect(() => {
    const loadAppliedJobs = async () => {
      try {
        const storedJobs = await AsyncStorage.getItem("appliedJobs");
        if (storedJobs) setAppliedJobs(JSON.parse(storedJobs));
      } catch (e) {
        // ignore
      }
    };
    loadAppliedJobs();
  }, []);

  // Navigate to Apply Page
  const handleApply = (jobId) => {
    router.push(`/jobs/apply/${jobId}`);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Welcome to Luffy’s Job Connect 🎉</Text>
      <Text style={styles.subtitle}>Find the best opportunities and connect with employers today!</Text>

      {/* Featured Jobs Carousel */}
      <Text style={styles.categoryTitle}>⭐ Featured Jobs</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.carousel}
        contentContainerStyle={styles.carouselContent}
      >
        {jobs.filter(j => j.featured).map(job => (
          <TouchableOpacity
            key={job.id}
            style={styles.featuredCard}
            onPress={() => router.push(`/jobs/${job.id}`)}
          >
            <Text style={styles.featuredTitle}>{job.title}</Text>
            <Text style={styles.featuredCompany}>{job.company}</Text>
            <Text style={styles.featuredLocation}>{job.location}</Text>
            <Text style={styles.featuredSalary}>{job.salary}</Text>
            <TouchableOpacity
              style={[
                styles.featuredApplyButton,
                appliedJobs.includes(job.id) && { backgroundColor: "gray" },
              ]}
              disabled={appliedJobs.includes(job.id)}
              onPress={() => handleApply(job.id)}
            >
              <Text style={styles.featuredApplyText}>
                {appliedJobs.includes(job.id) ? "Applied" : "Quick Apply"}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Tech Jobs */}
      <Text style={styles.categoryTitle}>🔥 Tech Jobs</Text>
      {jobs.filter(j => j.category === "Tech Jobs").map(job => (
        <TouchableOpacity
          key={job.id}
          style={styles.jobCard}
          onPress={() => router.push(`/jobs/${job.id}`)}
        >
          <View style={styles.jobInfo}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobCompany}>{job.company}</Text>
            <Text style={styles.jobDetails}>{job.location} • {job.salary}</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.applyButton,
              appliedJobs.includes(job.id) && { backgroundColor: "gray" },
            ]}
            disabled={appliedJobs.includes(job.id)}
            onPress={() => handleApply(job.id)}
          >
            <Text style={styles.applyText}>
              {appliedJobs.includes(job.id) ? "Applied ✅" : "Apply"}
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}

      {/* Top Jobs */}
      <Text style={styles.categoryTitle}>🔥 Top Jobs</Text>
      {jobs.filter(j => j.category === "Top Jobs").map(job => (
        <TouchableOpacity
          key={job.id}
          style={styles.jobCard}
          onPress={() => router.push(`/jobs/${job.id}`)}
        >
          <View style={styles.jobInfo}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobCompany}>{job.company}</Text>
            <Text style={styles.jobDetails}>{job.location} • {job.salary}</Text>
          </View>
          <TouchableOpacity
            style={[
              styles.applyButton,
              appliedJobs.includes(job.id) && { backgroundColor: "gray" },
            ]}
            disabled={appliedJobs.includes(job.id)}
            onPress={() => handleApply(job.id)}
          >
            <Text style={styles.applyText}>
              {appliedJobs.includes(job.id) ? "Applied ✅" : "Apply"}
            </Text>
          </TouchableOpacity>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/applications")}
      >
        <Text style={styles.buttonText}>📄 Application Status</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#ff4d6d" }]}
        onPress={() => router.push("/authentication/login")}
      >
        <Text style={styles.buttonText}>🚪 Log Out</Text>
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
  title: { color: "#fff", fontSize: 24, fontWeight: "bold", marginTop: 40 },
  subtitle: { color: "#bbb", marginVertical: 10, textAlign: "center" },
  categoryTitle: { color: "#fff", fontSize: 18, fontWeight: "bold", marginVertical: 10, alignSelf: "flex-start", width: "100%" },
  carousel: {
    height: 180,
    marginBottom: 20,
  },
  carouselContent: {
    paddingHorizontal: 10,
  },
  featuredCard: {
    backgroundColor: "#1c2541",
    borderRadius: 15,
    padding: 15,
    marginRight: 15,
    width: width * 0.7,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  featuredTitle: { color: "#fff", fontSize: 18, fontWeight: "bold", marginBottom: 5 },
  featuredCompany: { color: "#5bc0be", fontSize: 14, marginBottom: 3 },
  featuredLocation: { color: "#ccc", fontSize: 12, marginBottom: 3 },
  featuredSalary: { color: "#00b894", fontSize: 14, fontWeight: "bold", marginBottom: 10 },
  featuredApplyButton: { backgroundColor: "#00b894", paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, alignItems: "center" },
  featuredApplyText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  jobCard: {
    backgroundColor: "#1c2541",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  jobInfo: {
    flex: 1,
  },
  jobTitle: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  jobCompany: { color: "#5bc0be", fontSize: 14, marginTop: 2 },
  jobDetails: { color: "#ccc", fontSize: 12, marginTop: 2 },
  applyButton: { backgroundColor: "#3a506b", paddingVertical: 8, paddingHorizontal: 15, borderRadius: 8 },
  applyText: { color: "#fff", fontWeight: "bold" },
  button: { backgroundColor: "#3a506b", padding: 15, borderRadius: 10, marginTop: 20, width: "90%", alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
