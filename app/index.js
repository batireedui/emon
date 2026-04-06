import React, { useEffect, useRef } from "react";
import {
  Image,
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const router = useRouter();

  // Animation values
  const logoScale = useRef(new Animated.Value(0.7)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const taglineOpacity = useRef(new Animated.Value(0)).current;
  const taglineY = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    // Logo fade + scale in
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start(() => {
      // Tagline slides up after logo appears
      Animated.parallel([
        Animated.timing(taglineOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(taglineY, {
          toValue: 0,
          duration: 400,
          useNativeDriver: true,
        }),
      ]).start();
    });

    // Navigate to onboarding screen after delay
    const timer = setTimeout(() => {
      router.replace("/onboarding");
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1B4FBB" />
      <Image
        source={require("../assets/1.jpg")}
        style={{ width: width, height: height }}
      />
      {/* Subtle radial glow in center 
      <View style={styles.glowCircle} />

      {/* Logo and tagline wrapper
      <Animated.View
        style={[
          styles.logoWrapper,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        {/* Icon box 
        <View style={styles.logoBox}>
          <View style={styles.iconContainer}>
            <Text style={styles.eIcon}>e</Text>
          </View>
          <Text style={styles.logoText}>mongolia</Text>
        </View>

        {/* Tagline 
        <Animated.Text
          style={[
            styles.tagline,
            {
              opacity: taglineOpacity,
              transform: [{ translateY: taglineY }],
            },
          ]}
        >
          ЦАХИМ ҮНДЭСТЭН
        </Animated.Text>
      </Animated.View>*/}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2f5597",
    alignItems: "center",
    justifyContent: "center",
  },

  // Subtle center glow
  glowCircle: {
    position: "absolute",
    width: width * 0.9,
    height: width * 0.9,
    borderRadius: (width * 0.9) / 2,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },

  logoWrapper: {
    alignItems: "center",
    gap: 10,
  },

  logoBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    // Subtle shadow so it pops on the blue
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },

  eIcon: {
    fontSize: 26,
    fontWeight: "900",
    color: "#E53935",
    fontStyle: "italic",
    lineHeight: 30,
  },

  logoText: {
    fontSize: 32,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },

  tagline: {
    fontSize: 12,
    fontWeight: "500",
    color: "rgba(255, 255, 255, 0.65)",
    letterSpacing: 3,
    marginTop: 4,
  },
});
