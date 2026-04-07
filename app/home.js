import React, { useRef, useEffect } from "react";
import {
  Image,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  Dimensions,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import SimpleLineIcons from "@expo/vector-icons/SimpleLineIcons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
const { width, height } = Dimensions.get("window");

const POPULAR = [
  { id: 1, label: "Цэргийн\nалба", bg: "#D4E9F7", emoji: "📋" },
  { id: 2, label: "Бичиг\nбаримт", bg: "#FDE8C8", emoji: "🔑" },
  { id: 3, label: "Хүүхэд", bg: "#FFF3C4", emoji: "🧩" },
  { id: 4, label: "Эрүүл мэнд", bg: "#D4F7E9", emoji: "🏥" },
  { id: 5, label: "Нийгмийн\nдаатгал", bg: "#EAD4F7", emoji: "🛡️" },
];

const QUICK_INFO = [
  { icon: "🌤️", text: "Өдөр 20° C" },
  { icon: "📅", text: "Цагалбар" },
  { icon: "💵", text: "3,571.64 ₮" },
];

const NAV_ITEMS = [
  { icon: "home", label: "Нүүр", route: "/home" },
  { icon: "file-document", label: "Үйлчилгээ", route: "/services" },
  { icon: null, label: null, route: null, isQR: true },
  { icon: "arrange-send-backward", label: "Нэмэлт", route: "/extras" },
  { icon: "account-circle-outline", label: "Профайл", route: "/profile" },
];

export default function HomeScreen() {
  const router = useRouter();

  const headerAnim = useRef(new Animated.Value(0)).current;
  const heroAnim = useRef(new Animated.Value(0)).current;
  const pillsAnim = useRef(new Animated.Value(0)).current;
  const cardAnims = useRef(POPULAR.map(() => new Animated.Value(0))).current;
  const bannerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const make = (anim, delay, duration = 420) =>
      Animated.timing(anim, {
        toValue: 1,
        duration,
        delay,
        useNativeDriver: true,
      });

    Animated.parallel([
      make(headerAnim, 0),
      make(heroAnim, 100),
      make(pillsAnim, 200),
      ...cardAnims.map((a, i) => make(a, 300 + i * 70)),
      make(bannerAnim, 600),
    ]).start();
  }, []);

  const fadeSlide = (anim, dy = 18) => ({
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

      {/* Header */}
      <Animated.View style={[styles.header, fadeSlide(headerAnim, -10)]}>
        <View style={styles.logoRow}>
          <Image
            source={require("../assets/E-Mongolia_Logo.png")}
            style={{ width: 150, height: 45 }}
          />

          {/*
          <View style={styles.logoIconBox}>
            <Text style={styles.logoE}>e</Text>
          </View>
          <View>
            <Text style={styles.logoText}>mongolia</Text>
            <Text style={styles.logoSub}>ЦАХИМ ҮНДЭСТЭН</Text>
          </View>
          */}
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>
              <SimpleLineIcons name="bell" size={24} color="#0160db" />
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <Text style={styles.iconBtnText}>
              <SimpleLineIcons name="menu" size={24} color="#0160db" />
            </Text>
          </TouchableOpacity>
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <Animated.View style={[styles.hero, fadeSlide(heroAnim)]}>
          <Text style={styles.heroTitle}>
            Төрийн үйлчилгээ, мэдээллийг{"\n"}нэг дороос
          </Text>
          <TouchableOpacity
            style={styles.searchBar}
            activeOpacity={0.8}
            onPress={() => router.push("/search")}
          >
            <Text style={styles.searchIcon}>
              <FontAwesome name="microphone" size={24} color="#0160db" />
            </Text>
            <Text style={styles.searchPlaceholder}>Үйлчилгээ хайх</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Pills */}
        <Animated.View style={[styles.pillsRow, fadeSlide(pillsAnim)]}>
          {QUICK_INFO.map((p, i) => (
            <TouchableOpacity key={i} style={styles.pill} activeOpacity={0.75}>
              <Text style={styles.pillIcon}>{p.icon}</Text>
              <Text style={styles.pillText}>{p.text}</Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Popular */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Хөтөч</Text>
          <TouchableOpacity>
            <Text style={styles.sectionMore}>Бүгд &gt;</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsScroll}
        >
          {POPULAR.map((item, i) => (
            <Animated.View key={item.id} style={fadeSlide(cardAnims[i])}>
              <TouchableOpacity
                style={[styles.card, { backgroundColor: item.bg }]}
                activeOpacity={0.8}
              >
                <Text style={styles.cardLabel}>{item.label}</Text>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>

        {/* Banner */}
        <Animated.View style={[styles.banner, fadeSlide(bannerAnim)]}>
          <View style={styles.bannerLeft}>
            <Text style={styles.bannerEmoji}>💼</Text>
          </View>
          <View style={styles.bannerCenter}>
            <Text style={styles.bannerCount}>20,000+</Text>
            <Text style={styles.bannerLabel}>Нээлттэй ажлын байр</Text>
          </View>
          <TouchableOpacity style={styles.bannerBtn}>
            <Text style={styles.bannerBtnText}>Үйлчилгээ{"\n"}авах</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* News */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Мэдээ</Text>
          <TouchableOpacity>
            <Text style={styles.sectionMore}>Бүгд &gt;</Text>
          </TouchableOpacity>
        </View>

        {[1, 2].map((n) => (
          <TouchableOpacity key={n} style={styles.newsCard} activeOpacity={0.8}>
            <View style={styles.newsThumb}>
              <Text style={{ fontSize: 28 }}>📰</Text>
            </View>
            <View style={styles.newsContent}>
              <Text style={styles.newsTag}>Мэдэгдэл</Text>
              <Text style={styles.newsTitle} numberOfLines={2}>
                Иргэдэд зориулсан цахим үйлчилгээний шинэчлэл
              </Text>
              <Text style={styles.newsDate}>2026.04.06</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 24 }} />
      </ScrollView>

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
          const isActive = item.route === "/home";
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

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#EEF3FB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#EEF3FB",
  },
  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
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
  headerActions: {
    flexDirection: "row",
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 10,
    color: "#1A1A2E",
    alignItems: "center",
    justifyContent: "center",
  },
  iconBtnText: {
    fontSize: 18,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 12 },
  hero: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 60,
    gap: 16,
    backgroundColor: "#E2ECFA",
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "500",
    color: "#1A1A2E",
    lineHeight: 28,
    textAlign: "center",
  },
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
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  searchIcon: { fontSize: 18 },
  searchPlaceholder: {
    fontSize: 15,
    color: "#8A9BB5",
    fontWeight: "400",
  },
  pillsRow: {
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "#D6E4F7",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  pillIcon: { fontSize: 13 },
  pillText: { fontSize: 12, color: "#1A1A2E", fontWeight: "500" },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 10,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1A1A2E",
  },
  sectionMore: {
    fontSize: 13,
    color: "#1B4FBB",
    fontWeight: "600",
  },
  cardsScroll: {
    paddingHorizontal: 20,
    gap: 10,
    paddingBottom: 4,
  },
  card: {
    width: 130,
    height: 150,
    borderRadius: 18,
    padding: 14,
    justifyContent: "space-between",
  },
  cardLabel: {
    fontSize: 15,
    fontWeight: "500",
    color: "#1A1A2E",
    lineHeight: 18,
  },
  cardEmoji: {
    fontSize: 48,
    alignSelf: "flex-end",
  },
  banner: {
    marginHorizontal: 20,
    marginTop: 16,
    marginBottom: 20,
    backgroundColor: "#1A2A6C",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    overflow: "hidden",
  },
  bannerLeft: { marginRight: 12 },
  bannerEmoji: { fontSize: 44 },
  bannerCenter: { flex: 1 },
  bannerCount: {
    fontSize: 28,
    fontWeight: "500",
    color: "#A8C8FF",
    lineHeight: 32,
  },
  bannerLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#FFFFFF",
    marginTop: 2,
  },
  bannerBtn: {
    backgroundColor: "#1B4FBB",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  bannerBtnText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 16,
  },
  newsCard: {
    marginHorizontal: 20,
    marginBottom: 10,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    flexDirection: "row",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E2EAF8",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  newsThumb: {
    width: 80,
    backgroundColor: "#EEF3FB",
    alignItems: "center",
    justifyContent: "center",
  },
  newsContent: {
    flex: 1,
    padding: 12,
    gap: 4,
  },
  newsTag: {
    fontSize: 10,
    fontWeight: "700",
    color: "#1B4FBB",
    backgroundColor: "#EBF0FB",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    overflow: "hidden",
  },
  newsTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1A1A2E",
    lineHeight: 18,
  },
  newsDate: {
    fontSize: 11,
    color: "#8A9BB5",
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
  tabLabel: {
    fontSize: 10,
    color: "#8A9BB5",
    fontWeight: "500",
  },
  tabLabelActive: {
    color: "#1B4FBB",
    fontWeight: "700",
  },
  tabActiveDot: {
    position: "absolute",
    bottom: -6,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#1B4FBB",
  },
  qrBtnWrapper: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-end",
    marginBottom: 6,
  },
  qrBtn: {
    width: 52,
    height: 52,
    backgroundColor: "#1e75f7",
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  qrBtnText: {
    fontSize: 22,
    color: "#FFFFFF",
  },
});
