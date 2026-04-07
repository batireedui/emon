import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { WebView } from "react-native-webview";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router";
import { useState, useEffect } from "react";
export default function ResultScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const [pdfUrl, setpdfUrl] = useState("");

  useEffect(() => {
    if (id == 10) {
      setpdfUrl("https://www.ssa.gov/OP_Home/ssact/title02/0205.htm");
    } else if (id == 4) {
      setpdfUrl("https://www.ssa.gov/OP_Home/ssact/title02/0205.htm");
    }
  }, []);

  console.log("ID:" + id);

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} />
        </TouchableOpacity>

        <Text style={styles.title}>Үр дүн</Text>

        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="close" size={24} />
        </TouchableOpacity>
      </View>

      {pdfUrl == "" ? (
        <View style={styles.webviewContainer}></View>
      ) : (
        <View style={styles.webviewContainer}>
          <WebView source={{ uri: pdfUrl }} style={{ flex: 1 }} />
        </View>
      )}

      {/* BUTTONS */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.sendBtn}>
          <Ionicons name="paper-plane-outline" size={20} color="#1d4ed8" />
          <Text style={styles.sendText}>Илгээх</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.downloadBtn}>
          <Ionicons name="download-outline" size={20} color="#fff" />
          <Text style={styles.downloadText}>Татах</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f4f7" },

  header: {
    height: 80,
    paddingTop: 40,
    backgroundColor: "#dbeafe",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },

  title: { fontSize: 18, fontWeight: "600" },

  webviewContainer: {
    flex: 1,
    margin: 10,
    borderRadius: 12,
    overflow: "hidden",
  },

  footer: {
    flexDirection: "row",
    padding: 16,
    gap: 10,
  },

  sendBtn: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#e5edff",
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  downloadBtn: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },

  sendText: { color: "#1d4ed8", fontWeight: "600" },
  downloadText: { color: "#fff", fontWeight: "600" },
});
