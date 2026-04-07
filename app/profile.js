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
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";

import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
const { width } = Dimensions.get("window");

// ── Data ────────────────────────────────────────────────────
const DOCUMENTS = [
  {
    id: "id",
    type: "Иргэний үнэмлэх",
    bg: "#FFF8E8",
    borderColor: "#F5DFA0",
    fields: [
      { label: "Овор Family name", value: "Нүүдэл" },
      { label: "Эцэг/ эх /-ийн нэр Surname", value: "Солонго" },
      { label: "Нэр Given name", value: "Намбарнанзад" },
      { label: "Хүйс Sex", value: "Эрэгтэй" },
      { label: "Төрсөн он, сар өдөр Date of birth", value: "2004/04/16" },
      { label: "Иргэний бүртгэлийн дугаар", value: "624395189517" },
    ],
  },
];

const MENU_GROUPS = [
  {
    id: "g1",
    items: [
      {
        id: "state",
        icon: "🧑‍💼",
        iconBg: "#FFEBE6",
        label: "Төрд байгаа миний мэдээлэл",
      },
      { id: "wallet", icon: "💳", iconBg: "#E3F2FD", label: "Цахим хэтэвч" },
    ],
  },
  {
    id: "g2",
    items: [
      {
        id: "history",
        icon: "📥",
        iconBg: "#E8F5E9",
        label: "Үйлчилгээний түүх",
      },
    ],
  },
  {
    id: "g3",
    items: [
      { id: "mail", icon: "📬", iconBg: "#FFEBE6", label: "Үндэсний шуудан" },
      { id: "thanks", icon: "💬", iconBg: "#EDE7F6", label: "Талархал" },
      { id: "survey", icon: "📋", iconBg: "#E0F7FA", label: "Санал асуулга" },
      {
        id: "complaint",
        icon: "📝",
        iconBg: "#E0F7FA",
        label: "Өргөдөл, гомдол",
      },
      { id: "verify", icon: "✅", iconBg: "#E8F5E9", label: "Баталгаажуулалт" },
    ],
  },
  {
    id: "g4",
    items: [
      {
        id: "logout",
        icon: "🚪",
        iconBg: "#FFEBE6",
        label: "Системээс гарах",
        danger: true,
      },
    ],
  },
];

// ── Menu Item ─────────────────────────────────────────────────
const MenuItem = ({ item, isLast, onPress }) => (
  <TouchableOpacity
    style={[menuStyles.item, !isLast && menuStyles.itemBorder]}
    activeOpacity={0.7}
    onPress={onPress}
  >
    <View style={[menuStyles.iconBox, { backgroundColor: item.iconBg }]}>
      <Text style={menuStyles.icon}>{item.icon}</Text>
    </View>
    <Text style={[menuStyles.label, item.danger && menuStyles.labelDanger]}>
      {item.label}
    </Text>
    <Text style={menuStyles.arrow}>›</Text>
  </TouchableOpacity>
);

// ── Main Screen ──────────────────────────────────────────────
export default function ProfileScreen() {
  const router = useRouter();

  const headerAnim = useRef(new Animated.Value(0)).current;
  const contentAnim = useRef(new Animated.Value(0)).current;

  function BottomTabBar({ active, router }) {
    const tabs = [
      { key: "home", icon: "🏠", label: "Нүүр", route: "/home" },
      { key: "services", icon: "📄", label: "Үйлчилгээ", route: "/services" },
      { key: "qr", icon: null, label: null, route: null, isQR: true },
      { key: "extras", icon: "🎁", label: "Нэмэлт", route: "/extras" },
      { key: "profile", icon: "👤", label: "Профайл", route: "/profile" },
    ];
  }
  useEffect(() => {
    Animated.sequence([
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(contentAnim, {
        toValue: 1,
        duration: 380,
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

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#EEF3FB" />

      <Animated.ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        // Pass animation via onScroll optional
      >
        {/* User info card */}
        <Animated.View style={[styles.userCard, fadeUp(headerAnim, -10)]}>
          <TouchableOpacity style={styles.userRow} activeOpacity={0.8}>
            <View style={styles.avatarBox}>
              <Image source={require("../assets/avatar.png")} style={{ width: 48, height: 48, borderRadius: 24 }} />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>С.Намбарнанзад</Text>
              <Text style={styles.userEmail}>624395189517@e-mongolia.mn</Text>
            </View>
            <Text style={styles.userArrow}>›</Text>
          </TouchableOpacity>

          <View style={styles.userDivider} />

          <TouchableOpacity style={styles.serviceCountRow} activeOpacity={0.8}>
            <Text style={styles.serviceCountText}>
              Та нийт <Text style={styles.serviceCountNum}>86</Text> үйлчилгээ
              авч дараах{"\n"}хэмнэлтийг хийсэн байна
            </Text>
            <Text style={styles.serviceCountIcon}>⬇️</Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View style={fadeUp(contentAnim)}>
          {/* Documents section */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Миний бичиг баримтууд</Text>
            <TouchableOpacity style={styles.refreshBtn}>
              <Text style={styles.refreshText}>Шинэчлэх</Text>
            </TouchableOpacity>
          </View>

          {/* ID Card horizontal scroll */}
          <View>
            <Image
              source={require("../assets/unemleh.jpg")}
              style={{ width: width, height: 200, borderRadius: 16 }}
            />
          </View>

          {/* View all docs */}
          <TouchableOpacity style={styles.viewAllBtn} activeOpacity={0.8}>
            <Text style={styles.viewAllText}>Бүх бичиг баримтыг харах</Text>
          </TouchableOpacity>

          {/* Menu groups */}
          {MENU_GROUPS.map((group) => (
            <View key={group.id} style={styles.menuGroup}>
              {group.items.map((item, i) => (
                <MenuItem
                  key={item.id}
                  item={item}
                  isLast={i === group.items.length - 1}
                  onPress={() => {
                    if (item.id === "logout") router.replace("/pin");
                  }}
                />
              ))}
            </View>
          ))}

          <View style={{ height: 20 }} />
        </Animated.View>
      </Animated.ScrollView>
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

  scrollContent: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 20 },

  // User card
  userCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 20,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E2EAF8",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },

  userRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },

  avatarBox: {
    width: 48,
    height: 48,
    backgroundColor: "#EEF3FB",
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#D6E4F7",
  },
  avatarText: { fontSize: 22 },

  userInfo: { flex: 1 },
  userName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1B4FBB",
    marginBottom: 2,
  },
  userEmail: { fontSize: 12, color: "#8A9BB5" },
  userArrow: { fontSize: 22, color: "#8A9BB5", fontWeight: "300" },

  userDivider: { height: 1, backgroundColor: "#F0F4FC", marginHorizontal: 16 },

  serviceCountRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
  },
  serviceCountText: { fontSize: 14, color: "#1A1A2E", lineHeight: 20, flex: 1 },
  serviceCountNum: { fontWeight: "800", color: "#1B4FBB", fontSize: 16 },
  serviceCountIcon: { fontSize: 20 },

  // Section header
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: "800", color: "#1A1A2E" },
  refreshBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: "#D6E4F7",
  },
  refreshText: { fontSize: 13, fontWeight: "600", color: "#1A1A2E" },

  // Cards scroll
  cardsScroll: { gap: 12, paddingRight: 4, paddingBottom: 4 },

  docPlaceholder: {
    width: width * 0.6,
    height: 160,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2EAF8",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  docPlaceholderIcon: { fontSize: 36 },
  docPlaceholderText: { fontSize: 14, fontWeight: "600", color: "#4A5568" },

  // View all
  viewAllBtn: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    marginBottom: 20,
    marginTop: 4,
    borderWidth: 1,
    borderColor: "#D6E4F7",
  },
  viewAllText: { fontSize: 14, fontWeight: "600", color: "#1B4FBB" },

  // Menu group
  menuGroup: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    marginBottom: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E2EAF8",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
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

// Menu item styles
const menuStyles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  itemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: "#F0F4FC",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { fontSize: 20 },
  label: { flex: 1, fontSize: 15, fontWeight: "500", color: "#1A1A2E" },
  labelDanger: { color: "#E53935" },
  arrow: { fontSize: 20, color: "#C5CDD8", fontWeight: "300" },
  
});
