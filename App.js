import React from "react";
import { View, Text, Image, ScrollView, StyleSheet, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const hobbies = ["Reading", "Gaming", "Basketball", "Cooking"];

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Image
          source={require("./assets/profile.png")}
          style={styles.avatar}
        />
        <Text style={styles.name}>Loraine Peliña</Text>
        <Text style={styles.course}>BS Information Technology</Text>
      </View>

      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        <Text style={styles.sectionTitle}>About Me</Text>
        <Text style={styles.paragraph}>
          Hi! I am a third-year IT student who loves building mobile apps and
          learning new tools. I enjoy solving problems, working with databases,
          and turning ideas into working projects. In my free time I like
          exploring new technologies and improving my skills one project at a
          time.
        </Text>

        <Text style={styles.sectionTitle}>Hobbies</Text>
        {hobbies.map((hobby) => (
          <View key={hobby} style={styles.hobbyRow}>
            <Text style={styles.bullet}>•</Text>
            <Text style={styles.hobbyText}>{hobby}</Text>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Online Photo (uri)</Text>
        <Image
          source={{ uri: "https://picsum.photos/300/200" }}
          style={styles.onlineImage}
        />
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>© 2026 Loraine Peliña</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#3a3a3a" },
  header: {
    backgroundColor: "#3a3a3a",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#ffffff",
    marginBottom: 12,
  },
  name: { fontSize: 22, fontWeight: "bold", color: "#ffffff" },
  course: { fontSize: 14, color: "#cccccc", marginTop: 4 },
  body: { flex: 1, backgroundColor: "#f4f4f4" },
  bodyContent: { padding: 16 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333333",
    marginTop: 16,
    marginBottom: 8,
  },
  paragraph: { fontSize: 14, color: "#444444", lineHeight: 22 },
  hobbyRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  bullet: { fontSize: 16, marginRight: 8, color: "#333333" },
  hobbyText: { fontSize: 14, color: "#444444" },
  onlineImage: { width: 300, height: 200, borderRadius: 12, marginBottom: 24 },
  footer: {
    backgroundColor: "#3a3a3a",
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  footerText: { color: "#ffffff", fontSize: 12 },
});
