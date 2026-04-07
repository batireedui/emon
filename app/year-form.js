import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router";
export default function YearFormScreen() {
  const router = useRouter();
  const [startYear, setStartYear] = useState("2025");
  const [endYear, setEndYear] = useState("2026");
  const [startError, setStartError] = useState("");
  const [endError, setEndError] = useState("");

  const startRef = useRef(null);
  const endRef = useRef(null);

  const pageAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const { title } = useLocalSearchParams();
  const { id } = useLocalSearchParams();

  useEffect(() => {
    Animated.parallel([
      Animated.timing(pageAnim, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: false,
      }),
      Animated.spring(btnAnim, {
        toValue: 1,
        tension: 55,
        friction: 7,
        delay: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const validate = () => {
    let valid = true;
    const currentYear = new Date().getFullYear();

    setStartError("");
    setEndError("");

    if (!startYear || startYear.length !== 4 || isNaN(Number(startYear))) {
      setStartError("Зөв он оруулна уу (жишээ нь: 2016)");
      valid = false;
    }

    if (!endYear || endYear.length !== 4 || isNaN(Number(endYear))) {
      setEndError("Зөв он оруулна уу");
      valid = false;
    }

    if (valid && Number(startYear) > Number(endYear)) {
      setEndError("Дуусах он эхлэх оноос их байх ёстой");
      valid = false;
    }

    if (valid && Number(endYear) > currentYear) {
      setEndError(`${currentYear} оноос их байж болохгүй`);
      valid = false;
    }

    return valid;
  };

  const handleSubmit = () => {
    if (validate()) {
      // Navigate or submit
      router.push({
        pathname: "/result",
        params: { id: id, title: title },
      });
    }
  };

  const fadeUp = (anim, dy = 16) => ({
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

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* Header with progress bar */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
            activeOpacity={0.7}
          >
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>

          {/* Progress bar */}
          <View style={styles.progressTrack}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: ["0%", "100%"],
                  }),
                },
              ]}
            />
          </View>

          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => router.dismiss()}
            activeOpacity={0.7}
          >
            <Text style={styles.closeIcon}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Animated.View style={[styles.formSection, fadeUp(pageAnim)]}>
            {/* Start year */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.required}>*</Text>
                <Text style={styles.label}>Эхлэх он</Text>
              </View>
              <TextInput
                ref={startRef}
                style={[
                  styles.input,
                  startError ? styles.inputError : null,
                  startYear ? styles.inputFilled : null,
                ]}
                value={startYear}
                onChangeText={(t) => {
                  setStartYear(t.replace(/[^0-9]/g, "").slice(0, 4));
                  setStartError("");
                }}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="Жишээ нь: 2016"
                placeholderTextColor="#B0BEC5"
                returnKeyType="next"
                onSubmitEditing={() => endRef.current?.focus()}
              />
              {startError ? (
                <Text style={styles.errorText}>{startError}</Text>
              ) : (
                <Text style={styles.hintText}>Жишээ нь: 2016</Text>
              )}
            </View>

            {/* End year */}
            <View style={styles.fieldGroup}>
              <View style={styles.labelRow}>
                <Text style={styles.required}>*</Text>
                <Text style={styles.label}>Дуусах он</Text>
              </View>
              <TextInput
                ref={endRef}
                style={[
                  styles.input,
                  endError ? styles.inputError : null,
                  endYear ? styles.inputFilled : null,
                ]}
                value={endYear}
                onChangeText={(t) => {
                  setEndYear(t.replace(/[^0-9]/g, "").slice(0, 4));
                  setEndError("");
                }}
                keyboardType="number-pad"
                maxLength={4}
                placeholder="Жишээ нь: 2026"
                placeholderTextColor="#B0BEC5"
                returnKeyType="done"
                onSubmitEditing={handleSubmit}
              />
              {endError ? (
                <Text style={styles.errorText}>{endError}</Text>
              ) : null}
            </View>
          </Animated.View>
        </ScrollView>

        {/* Submit button */}
        <Animated.View
          style={[
            styles.btnWrapper,
            {
              opacity: btnAnim,
              transform: [
                {
                  translateY: btnAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <TouchableOpacity
            style={styles.submitBtn}
            activeOpacity={0.85}
            onPress={handleSubmit}
          >
            <Text style={styles.submitBtnText}>Үргэлжлүүлэх</Text>
          </TouchableOpacity>
        </Animated.View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#EEF3FB",
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },

  backBtn: {
    width: 36,
    height: 36,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D6E4F7",
    alignItems: "center",
    justifyContent: "center",
  },

  backIcon: {
    fontSize: 18,
    color: "#1A1A2E",
    fontWeight: "500",
  },

  progressTrack: {
    flex: 1,
    height: 6,
    backgroundColor: "#D6E4F7",
    borderRadius: 3,
    overflow: "hidden",
  },

  progressFill: {
    height: "100%",
    backgroundColor: "#1B4FBB",
    borderRadius: 3,
  },

  closeBtn: {
    width: 36,
    height: 36,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D6E4F7",
    alignItems: "center",
    justifyContent: "center",
  },

  closeIcon: {
    fontSize: 14,
    color: "#4A5568",
    fontWeight: "600",
  },

  // Scroll
  scroll: { flex: 1 },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 20,
  },

  formSection: {
    gap: 24,
  },

  // Field
  fieldGroup: {
    gap: 6,
  },

  labelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 2,
  },

  required: {
    fontSize: 15,
    color: "#E53935",
    fontWeight: "700",
    lineHeight: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1A1A2E",
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
    color: "#1A1A2E",
    borderWidth: 1.5,
    borderColor: "#D6E4F7",
    fontWeight: "500",
  },

  inputFilled: {
    borderColor: "#1B4FBB",
    backgroundColor: "#FFFFFF",
  },

  inputError: {
    borderColor: "#E53935",
    backgroundColor: "#FFF5F5",
  },

  hintText: {
    fontSize: 12,
    color: "#8A9BB5",
    marginLeft: 2,
  },

  errorText: {
    fontSize: 12,
    color: "#E53935",
    fontWeight: "500",
    marginLeft: 2,
  },

  // Button
  btnWrapper: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === "ios" ? 28 : 20,
    paddingTop: 12,
    backgroundColor: "#EEF3FB",
  },

  submitBtn: {
    width: "100%",
    height: 54,
    borderRadius: 14,
    backgroundColor: "#1B4FBB",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  submitBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
});
