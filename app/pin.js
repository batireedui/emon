import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  TouchableOpacity,
  Dimensions,
  Vibration,
  Platform,
  TextInput,
  KeyboardAvoidingView,
} from "react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");
const PIN_LENGTH = 4;

export default function PinScreen() {
  const router = useRouter();
  const inputRef = useRef(null);
  const [pin, setPin] = useState("");
  const [hasError, setHasError] = useState(false);

  const containerAnim = useRef(new Animated.Value(0)).current;
  const shakeAnim = useRef(new Animated.Value(0)).current;
  const dotAnims = useRef(
    Array.from({ length: PIN_LENGTH }, () => new Animated.Value(0)),
  ).current;

  useEffect(() => {
    // Fade in
    Animated.timing(containerAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    // Auto focus — system keyboard гарна
    const t = setTimeout(() => inputRef.current?.focus(), 400);
    return () => clearTimeout(t);
  }, []);

  // Dot fill / clear animation
  useEffect(() => {
    const idx = pin.length - 1;
    if (idx >= 0) {
      Animated.spring(dotAnims[idx], {
        toValue: 1,
        tension: 80,
        friction: 5,
        useNativeDriver: true,
      }).start();
    }
    for (let i = pin.length; i < PIN_LENGTH; i++) {
      Animated.timing(dotAnims[i], {
        toValue: 0,
        duration: 120,
        useNativeDriver: true,
      }).start();
    }
  }, [pin]);

  const shakeAndReset = useCallback(() => {
    setHasError(true);
    if (Platform.OS !== "web") Vibration.vibrate([0, 80, 60, 80]);

    Animated.sequence([
      Animated.timing(shakeAnim, {
        toValue: 10,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -10,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: -8,
        duration: 60,
        useNativeDriver: true,
      }),
      Animated.timing(shakeAnim, {
        toValue: 0,
        duration: 60,
        useNativeDriver: true,
      }),
    ]).start(() => {
      dotAnims.forEach((anim) => anim.setValue(0));
      setPin("");
      setHasError(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    });
  }, [shakeAnim, dotAnims]);

  const handleChangeText = useCallback(
    (text) => {
      // Зөвхөн тоо, PIN_LENGTH хүртэл
      const digits = text.replace(/[^0-9]/g, "").slice(0, PIN_LENGTH);
      setPin(digits);

      if (digits.length === PIN_LENGTH) {
        inputRef.current?.blur();
        setTimeout(() => {
          if (digits === "1234") {
            router.replace("/home");
          } else {
            shakeAndReset();
          }
        }, 300);
      }
    },
    [shakeAndReset, router],
  );

  return (
    <KeyboardAvoidingView style={styles.container}>

      {/* Hidden input — system keyboard дуудах */}
      <TextInput
        ref={inputRef}
        value={pin}
        onChangeText={handleChangeText}
        keyboardType="number-pad"
        maxLength={PIN_LENGTH}
        style={styles.hiddenInput}
        caretHidden
        contextMenuHidden
        autoComplete="off"
        textContentType="oneTimeCode"
      />
      <Animated.View
        style={[
          styles.inner,
          {
            opacity: containerAnim,
            transform: [
              {
                translateY: containerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [24, 0],
                }),
              },
            ],
          },
        ]}
      >
        {/* Title */}
        <View style={styles.topSection}>
          <Text style={styles.title}>
            Та пин кодоо оруулан системд{"\n"}нэвтэрнэ үү
          </Text>

          {/* PIN dots — дарахад keyboard дахин гарна */}
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => inputRef.current?.focus()}
          >
            <Animated.View
              style={[
                styles.dotsRow,
                { transform: [{ translateX: shakeAnim }] },
              ]}
            >
              {Array.from({ length: PIN_LENGTH }).map((_, i) => {
                const filled = i < pin.length;
                return (
                  <Animated.View
                    key={i}
                    style={[
                      styles.dotBox,
                      filled && styles.dotBoxActive,
                      hasError && styles.dotBoxError,
                      {
                        transform: [
                          {
                            scale: filled
                              ? dotAnims[i].interpolate({
                                  inputRange: [0, 1],
                                  outputRange: [0.8, 1],
                                })
                              : 1,
                          },
                        ],
                      },
                    ]}
                  >
                    {filled && (
                      <Animated.View
                        style={[
                          styles.dotFill,
                          hasError && styles.dotFillError,
                          { transform: [{ scale: dotAnims[i] }] },
                        ]}
                      />
                    )}
                  </Animated.View>
                );
              })}
            </Animated.View>
          </TouchableOpacity>

          {hasError && (
            <Text style={styles.errorText}>Пин код буруу байна</Text>
          )}

          {/* Links */}
          <View style={styles.linksRow}>
            <TouchableOpacity>
              <Text style={styles.linkText}>Пин кодоо мартсан?</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.linkText}>Өөр хэрэглэгчээр нэвтрэх</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sosButton} activeOpacity={0.85}>
              <Text style={styles.sosText}>SOS</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SOS */}
      </Animated.View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF3FB",
    justifyContent: "center",
    height: "100%",
  },

  // System keyboard дуудах hidden input
  hiddenInput: {
    position: "absolute",
    width: 1,
    height: 1,
    opacity: 0,
    top: -100,
    left: -100,
  },

  inner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 80,
    paddingBottom: 48,
    paddingHorizontal: 24,
  },

  topSection: {
    alignItems: "center",
    gap: 36,
    width: "100%",
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A2E",
    textAlign: "center",
    lineHeight: 26,
  },

  dotsRow: {
    flexDirection: "row",
    gap: 16,
  },

  dotBox: {
    width: 62,
    height: 62,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#D6E4F7",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#1B4FBB",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },

  dotBoxActive: {
    borderColor: "#1B4FBB",
    borderWidth: 2,
  },

  dotBoxError: {
    borderColor: "#E53935",
  },

  dotFill: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#1B4FBB",
  },

  dotFillError: {
    backgroundColor: "#E53935",
  },

  errorText: {
    fontSize: 13,
    color: "#E53935",
    fontWeight: "500",
    marginTop: -20,
  },

  linksRow: {
    gap: 30,
    width: "100%",
  },

  linkText: {
    fontSize: 15,
    color: "#1B4FBB",
    fontWeight: "500",
  },

  sosButton: {
    width: "100%",
    height: 54,
    borderRadius: 14,
    backgroundColor: "#E53935",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#E53935",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },

  sosText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 3,
  },
});
