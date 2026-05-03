import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

import StatusCard from "@/components/StatusCard/StatusCard";
import IssueCard from "@/components/IssueCard/IssueCard";
import ReportIssueModal from "@/components/ReportIssueModal/ReportIssueModal";
import { Issue } from "@/types/issue";

import { useState } from "react";

const ISSUES: Issue[] = [
  {
    id: "1",
    title: "Pothole",
    description: "Large pothole causing damage",
    location: "Johannesburg",
    date: "Apr 26",
    status: "reported",
    image:
      "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=200",
  },
];

export default function DashboardScreen({ navigation }: any) {
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>

            {/* Header */}
            <View style={styles.header}>
            <View>
                <Text style={styles.title}>RoadReport</Text>
                <Text style={styles.subtitle}>John Doe</Text>
            </View>

            <TouchableOpacity onPress={() => navigation.replace("SignIn")}>
                <Ionicons name="log-out-outline" size={22} color="#2D5BFF" />
            </TouchableOpacity>
            </View>

            {/* Report Button */}
            <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
            <Ionicons name="camera-outline" size={18} color="#fff" />
            <Text style={styles.buttonText}>Report Issue</Text>
            </TouchableOpacity>
            

            {/* Stats */}
            <View style={styles.statsRow}>
            <StatusCard label="Total" value="3" />
            <StatusCard label="In Progress" value="1" />
            <StatusCard label="Resolved" value="1" />
            </View>

            {/* Issues */}
            <Text style={styles.sectionTitle}>Recent Issues</Text>

            {ISSUES.map((item) => (
            <IssueCard key={item.id} issue={item} />
            ))}
        </ScrollView>
        <ReportIssueModal
            visible={modalVisible}
            onClose={() => setModalVisible(false)}
        />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDEDED",
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#2D5BFF",
  },
  subtitle: {
    fontSize: 13,
    color: "#666",
  },
  button: {
    backgroundColor: "#2D5BFF",
    flexDirection: "row",
    justifyContent: "center",
    padding: 14,
    borderRadius: 8,
    marginBottom: 20,
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  statsRow: {
    flexDirection: "row",
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  },
});