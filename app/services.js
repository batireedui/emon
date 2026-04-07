import React, { useRef, useEffect } from "react";
import {
  Image,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  ScrollView,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
// ── Data ────────────────────────────────────────────────────
const FOR_YOU = [
  {
    id: "1",
    title: "Нийгмийн даатгалын шимтгэл төлөлтийн лавлагаа",
    free: true,
    channels: ["mobile", "desktop", "person"],
  },
  {
    id: "2",
    title: "Жолоочийн лавлагаа, мэдээлэл",
    free: true,
    channels: ["mobile", "desktop", "person"],
  },
  {
    id: "3",
    title: "Иргэний үнэмлэхийн лавлагаа",
    free: true,
    channels: ["mobile", "desktop"],
  },
];

const ALL_SERVICES = [
  {
    id: "4",
    title: "Хөдөлмөрийн чадвар алдалтын хувь, хугацаа тогтоосон акт",
    free: true,
    channels: ["mobile", "desktop", "person"],
  },
  {
    id: "5",
    title: "Нотариатаар гэрчлүүлсэн үйлдлийн архивын хуулбар авах",
    free: false,
    channels: ["mobile", "desktop", "person"],
  },
  {
    id: "6",
    title: "Иргэний оршин суугаа газрын хаягийн бүртгэлийн лавлагаа",
    free: true,
    channels: ["mobile", "desktop", "person"],
  },
  {
    id: "7",
    title: "Автотээврийн хэрэгслийн торгуулийн мэдээлэл",
    free: true,
    channels: ["mobile", "desktop"],
  },
  {
    id: "8",
    title: "Цэргийн бүртгэлийн лавлагаа",
    free: true,
    channels: ["mobile", "desktop", "person"],
  },
];

const CHANNEL_ICONS = { mobile: "📱", desktop: "🖥️", person: "👤" };

// ── Service Card ─────────────────────────────────────────────
const ServiceCard = ({ item, onPress, style }) => (
  <TouchableOpacity
    style={[styles.card, style]}
    activeOpacity={0.75}
    onPress={onPress}
  >
    <View style={styles.cardTop}>
      <View
        style={[styles.badge, item.free ? styles.badgeFree : styles.badgePaid]}
      >
        <Text
          style={[
            styles.badgeText,
            item.free ? styles.badgeFreeText : styles.badgePaidText,
          ]}
        >
          {item.free ? "Төлбөргүй" : "Төлбөртэй"}
        </Text>
      </View>
      <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Text style={styles.bookmark}>🔖</Text>
      </TouchableOpacity>
    </View>
    <Text style={styles.cardTitle}>{item.title}</Text>
    <View style={styles.cardBottom}>
      <Text style={styles.channelLabel}>Үйлчилгээ авах боломжтой суваг</Text>
      <View style={styles.channelIcons}>
        {item.channels.map((ch) => (
          <View key={ch} style={styles.channelIconBox}>
            <Text style={styles.channelIcon}>{CHANNEL_ICONS[ch]}</Text>
          </View>
        ))}
      </View>
    </View>
  </TouchableOpacity>
);

// ── Main Screen ──────────────────────────────────────────────
export default function ServicesScreen() {
  const router = useRouter();

  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(contentAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const fadeUp = (anim, dy = 14) => ({
    opacity: anim,
    transform: [
      {
        translateY: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [dy, 0],
        }),
      },
    ],
  });

  const handlePress = (item) => {
    router.push({
      pathname: "/service-detail2",
      params: { title: item.title },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#EEF3FB" />

      {/* Header */}
      <Animated.View style={[styles.header, fadeUp(headerAnim, -8)]}>
        <View style={styles.logoRow}>
          <Image
            source={require("../assets/E-Mongolia_Logo.png")}
            style={{ width: 150, height: 45 }}
          />
        </View>
        <TouchableOpacity style={styles.savedBtn} activeOpacity={0.8}>
          <Text style={styles.savedIcon}>🔖</Text>
          <Text style={styles.savedText}>Хадгалсан</Text>
        </TouchableOpacity>
      </Animated.View>

      <Animated.View style={[{ flex: 1 }, fadeUp(contentAnim)]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Search bar */}
          <TouchableOpacity
            style={styles.searchBar}
            activeOpacity={0.8}
            onPress={() => router.push("/search")}
          >
            <Text style={styles.searchMic}>🎙️</Text>
            <Text style={styles.searchPlaceholder}>Үйлчилгээ хайх</Text>
          </TouchableOpacity>

          {/* For you section */}
          <Text style={styles.sectionTitle}>Танд зориулсан</Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {FOR_YOU.map((item) => (
              <ServiceCard
                key={item.id}
                item={item}
                onPress={() => handlePress(item)}
                style={styles.cardHorizontal}
              />
            ))}
          </ScrollView>

          {/* All services section */}
          <View style={styles.allHeader}>
            <Text style={styles.sectionTitle}>Бүх үйлчилгээ</Text>
            <TouchableOpacity>
              <Text style={styles.categoryLink}>Ангилал &gt;</Text>
            </TouchableOpacity>
          </View>

          {ALL_SERVICES.map((item) => (
            <ServiceCard
              key={item.id}
              item={item}
              onPress={() => handlePress(item)}
              style={styles.cardVertical}
            />
          ))}

          <View style={{ height: 20 }} />
        </ScrollView>
      </Animated.View>

      {/* Bottom Tab Bar */}
      <View style={styles.tabBar}>
        {NAV_ITEMS.map((item, i) => {
          if (item.isQR) {
            return (
              <TouchableOpacity
                key={i}
                style={styles.qrBtnWrapper}
                activeOpacity={0.85}
              >
                <View style={styles.qrBtn}>
                  <Text style={styles.qrBtnText}>
                    <MaterialCommunityIcons
                      name="qrcode"
                      size={30}
                      color="#fff"
                    />
                  </Text>
                </View>
              </TouchableOpacity>
            );
          }
          const isActive = item.route === "/services";
          return (
            <TouchableOpacity
              key={i}
              style={styles.tabItem}
              onPress={() => item.route && router.push(item.route)}
              activeOpacity={0.7}
            >
              <MaterialCommunityIcons
                name={item.icon}
                size={30}
                color="#0570fc"
              />
              <Text
                style={[styles.tabLabel, isActive && styles.tabLabelActive]}
              >
                {item.label}
              </Text>
              {isActive && <View style={styles.tabActiveDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const NAV_ITEMS = [
  { icon: "home", label: "Нүүр", route: "/home" },
  { icon: "file-document", label: "Үйлчилгээ", route: "/services" },
  { icon: null, label: null, route: null, isQR: true },
  { icon: "arrange-send-backward", label: "Нэмэлт", route: "/extras" },
  { icon: "account-circle-outline", label: "Профайл", route: "/profile" },
];

// ── Styles ───────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#EEF3FB" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },

  logoRow: { flexDirection: "row", alignItems: "center", gap: 10 },

  logoIconBox: {
    width: 38,
    height: 38,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#D6E4F7",
    alignItems: "center",
    justifyContent: "center",
  },
  logoE: {
    fontSize: 20,
    fontWeight: "900",
    color: "#E53935",
    fontStyle: "italic",
  },
  logoText: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1B4FBB",
    lineHeight: 20,
  },
  logoSub: {
    fontSize: 8,
    color: "#8A9BB5",
    letterSpacing: 1.5,
    fontWeight: "500",
  },

  savedBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#D6E4F7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 1,
  },
  savedIcon: { fontSize: 15 },
  savedText: { fontSize: 13, fontWeight: "600", color: "#1A1A2E" },

  scrollContent: { paddingHorizontal: 16, paddingTop: 4 },

  searchBar: {
    backgroundColor: "#FFFFFF",
    borderRadius: 32,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1.5,
    borderColor: "#1B4FBB",
    marginBottom: 20,
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchMic: { fontSize: 18 },
  searchPlaceholder: { fontSize: 15, color: "#8A9BB5" },

  sectionTitle: {
    fontSize: 17,
    fontWeight: "800",
    color: "#1A1A2E",
    marginBottom: 12,
  },

  horizontalScroll: { gap: 10, paddingBottom: 4, paddingRight: 4 },

  allHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    marginTop: 20,
  },
  categoryLink: { fontSize: 14, color: "#1B4FBB", fontWeight: "600" },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: "#E2EAF8",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardHorizontal: { width: 260 },
  cardVertical: { marginBottom: 10 },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  badge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  badgeFree: { backgroundColor: "#E8F5E9" },
  badgePaid: { backgroundColor: "#FFF3E0" },
  badgeText: { fontSize: 12, fontWeight: "700" },
  badgeFreeText: { color: "#2E7D32" },
  badgePaidText: { color: "#E65100" },

  bookmark: { fontSize: 18, opacity: 0.35 },

  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1A1A2E",
    lineHeight: 22,
  },

  cardBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  channelLabel: { fontSize: 11, color: "#8A9BB5", flex: 1, marginRight: 8 },
  channelIcons: { flexDirection: "row", gap: 4 },
  channelIconBox: {
    width: 28,
    height: 28,
    backgroundColor: "#E8F5E9",
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  channelIcon: { fontSize: 14 },

  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#E2EAF8",
    paddingBottom: 20,
    paddingTop: 8,
    alignItems: "flex-end",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 8,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    gap: 3,
    position: "relative",
  },
  tabIcon: { fontSize: 22 },
  tabIconActive: {},
  tabLabel: { fontSize: 10, color: "#8A9BB5", fontWeight: "500" },
  tabLabelActive: { color: "#1B4FBB", fontWeight: "700" },
  activeDot: {
    position: "absolute",
    bottom: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#1B4FBB",
  },
  qrWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 6,
  },
  qrBtn: {
    width: 52,
    height: 52,
    backgroundColor: "#1B4FBB",
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  qrText: { fontSize: 22, color: "#FFFFFF" },
});
