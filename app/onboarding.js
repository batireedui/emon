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

const CENTER_X = width / 2;
const CENTER_Y = height / 2;

export default function OnboardingScreen() {
  const router = useRouter();

  useEffect(() => {
    // Navigate to PIN screen after delay
    const timer = setTimeout(() => {
      router.replace('/pin');
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/2.jpg")}
        style={{ width: width, height: height }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF3FB",
    alignItems: "center",
    justifyContent: "center",
  },
});
