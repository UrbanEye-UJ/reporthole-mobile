import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { Issue } from "@/types/issue";

type Props = {
  issue: Issue;
};

export default function IssueCard({ issue }: Props) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: issue.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title}>{issue.title}</Text>
        <Text style={styles.desc}>{issue.description}</Text>

        <Text style={styles.meta}>
          {issue.location} • {issue.date}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 10,
  },
  content: {
    flex: 1,
  },
  title: {
    fontWeight: "600",
    marginBottom: 3,
  },
  desc: {
    fontSize: 12,
    color: "#666",
  },
  meta: {
    fontSize: 11,
    color: "#999",
    marginTop: 5,
  },
});