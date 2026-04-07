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
const CARD_WIDTH = (width - 48) / 2;

const EXTRAS = [
  {
    id: "1",
    title: "Төрийн албан хаагчийн цэс",
    icon: "🏛️",
    iconBg: "#E3F2FD",
  },
  {
    id: "2",
    title: "Оюутан",
    icon: "🎓",
    iconBg: "#F3E5F5",
  },
  {
    id: "3",
    title: "Ажлын байр",
    icon: "💼",
    iconBg: "#E0F7FA",
  },
  {
    id: "4",
    title: "Нийтийн тээврийн тасалбар захиалга",
    icon: "🚇",
    iconBg: "#EDE7F6",
  },
  {
    id: "5",
    title: "11-11 төвд өргөдөл, гомдол илгээх",
    icon: "📋",
    iconBg: "#E0F7FA",
  },
  {
    id: "6",
    title: "АТГ-т хандах",
    icon: "🏅",
    iconBg: "#FFF8E1",
  },
];

export default function ExtrasScreen() {
  const router = useRouter();

  const headerAnim = useRef(new Animated.Value(0)).current;
  const gridAnim = useRef(EXTRAS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.stagger(
        60,
        gridAnim.map((a) =>
          Animated.spring(a, {
            toValue: 1,
            tension: 65,
            friction: 7,
            useNativeDriver: true,
          })
        )
      ),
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

  const NAV_ITEMS = [
    { icon: "home", label: "Нүүр", route: "/home" },
    { icon: "file-document", label: "Үйлчилгээ", route: "/services" },
    { icon: null, label: null, route: null, isQR: true },
    { icon: "arrange-send-backward", label: "Нэмэлт", route: "/extras" },
    { icon: "account-circle-outline", label: "Профайл", route: "/profile" },
  ];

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
      </Animated.View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Grid */}
        <View style={styles.grid}>
          {EXTRAS.map((item, i) => (
            <Animated.View
              key={item.id}
              style={[
                styles.cardWrapper,
                {
                  opacity: gridAnim[i],
                  transform: [
                    {
                      scale: gridAnim[i].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.88, 1],
                      }),
                    },
                  ],
                },
              ]}
            >
              <TouchableOpacity style={styles.card} activeOpacity={0.75}>
                <View
                  style={[styles.iconBox, { backgroundColor: item.iconBg }]}
                >
                  <Text style={styles.iconText}>{item.icon}</Text>
                </View>
                <Text style={styles.cardTitle}>{item.title}</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        <View style={{ height: 20 }} />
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
          const isActive = item.route === "/extras";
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
  safe: { flex: 1, backgroundColor: "#EEF3FB" },

  header: {
    flexDirection: "row",
    alignItems: "center",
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

  scrollContent: { paddingHorizontal: 16, paddingTop: 8 },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  cardWrapper: {
    width: CARD_WIDTH,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    gap: 14,
    borderWidth: 1,
    borderColor: "#E2EAF8",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
    minHeight: 130,
    justifyContent: "flex-start",
  },

  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  iconText: { fontSize: 24 },

  cardTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1A1A2E",
    lineHeight: 20,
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
