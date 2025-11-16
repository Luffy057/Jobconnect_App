import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";

const jobs = [
  {
    id: "1",
    title: "Frontend Developer",
    category: "Tech Jobs",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    salary: "$80,000 - $120,000",
    type: "Full-time",
    description: "We are looking for a skilled Frontend Developer to join our team. You will be responsible for building user interfaces using React, JavaScript, and modern web technologies.",
    requirements: [
      "3+ years of experience with React",
      "Proficiency in JavaScript, HTML, CSS",
      "Experience with state management (Redux, Context API)",
      "Knowledge of responsive design",
      "Familiarity with version control (Git)"
    ],
    benefits: [
      "Competitive salary",
      "Health insurance",
      "Flexible work hours",
      "Professional development budget",
      "Remote work options"
    ]
  },
  {
    id: "2",
    title: "Backend Engineer",
    category: "Tech Jobs",
    company: "DataFlow Systems",
    location: "New York, NY",
    salary: "$90,000 - $140,000",
    type: "Full-time",
    description: "Join our backend team to build scalable APIs and services. You'll work with Node.js, databases, and cloud infrastructure.",
    requirements: [
      "4+ years of backend development experience",
      "Strong knowledge of Node.js and Express",
      "Experience with databases (MongoDB, PostgreSQL)",
      "Understanding of RESTful APIs and microservices",
      "Knowledge of cloud platforms (AWS, Azure)"
    ],
    benefits: [
      "Excellent compensation package",
      "Comprehensive health benefits",
      "Stock options",
      "Learning and development opportunities",
      "Modern tech stack"
    ]
  },
  {
    id: "3",
    title: "Project Manager",
    category: "Top Jobs",
    company: "Innovate Solutions",
    location: "Austin, TX",
    salary: "$70,000 - $100,000",
    type: "Full-time",
    description: "Lead cross-functional teams in delivering complex projects. Coordinate between stakeholders, manage timelines, and ensure quality delivery.",
    requirements: [
      "5+ years of project management experience",
      "PMP or similar certification preferred",
      "Experience with Agile/Scrum methodologies",
      "Strong communication and leadership skills",
      "Proficiency in project management tools"
    ],
    benefits: [
      "Competitive salary",
      "Performance bonuses",
      "Professional development",
      "Flexible work environment",
      "Career growth opportunities"
    ]
  },
  {
    id: "4",
    title: "UI/UX Designer",
    category: "Top Jobs",
    company: "Creative Studios",
    location: "Los Angeles, CA",
    salary: "$65,000 - $95,000",
    type: "Full-time",
    description: "Create beautiful and intuitive user experiences. Work closely with product teams to design interfaces that delight users.",
    requirements: [
      "3+ years of UI/UX design experience",
      "Proficiency in Figma, Sketch, or Adobe XD",
      "Strong portfolio showcasing design work",
      "Understanding of user-centered design principles",
      "Knowledge of prototyping tools"
    ],
    benefits: [
      "Creative work environment",
      "Health and dental insurance",
      "Flexible hours",
      "Design conference budget",
      "Collaborative team culture"
    ]
  }
];

export default function JobDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const job = jobs.find(j => j.id === id);

  if (!job) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>Job not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{job.title}</Text>
      <Text style={styles.company}>{job.company}</Text>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Location:</Text>
          <Text style={styles.detailValue}>{job.location}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Salary:</Text>
          <Text style={styles.detailValue}>{job.salary}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Type:</Text>
          <Text style={styles.detailValue}>{job.type}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Category:</Text>
          <Text style={styles.detailValue}>{job.category}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Job Description</Text>
        <Text style={styles.description}>{job.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Requirements</Text>
        {job.requirements.map((req, index) => (
          <Text key={index} style={styles.listItem}>• {req}</Text>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Benefits</Text>
        {job.benefits.map((benefit, index) => (
          <Text key={index} style={styles.listItem}>• {benefit}</Text>
        ))}
      </View>

      <TouchableOpacity
        style={styles.applyButton}
        onPress={() => router.push(`/jobs/apply/${job.id}`)}
      >
        <Text style={styles.applyButtonText}>Apply for this Job</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>Back to Jobs</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#0b132b",
    padding: 20,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 5,
  },
  company: {
    color: "#5bc0be",
    fontSize: 18,
    marginBottom: 20,
  },
  error: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
  },
  detailsCard: {
    backgroundColor: "#1c2541",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  detailLabel: {
    color: "#ccc",
    fontSize: 16,
  },
  detailValue: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  description: {
    color: "#ccc",
    fontSize: 16,
    lineHeight: 24,
  },
  listItem: {
    color: "#ccc",
    fontSize: 16,
    marginBottom: 5,
    lineHeight: 22,
  },
  applyButton: {
    backgroundColor: "#00b894",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  backButton: {
    backgroundColor: "#3a506b",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
