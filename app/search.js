import React, { useRef, useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  TextInput,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

const RECENT_SEARCHES = [
  'цэргийн',
  'цэргийн бүртгэл',
  'эмнэ',
  'нэгд',
  'зээл',
];

const TRENDING = [
  'Нийгмийн даатгалын шимтгэл төлөлтийн лавлагаа',
  'Төрийн албанд ажиллаж буй албан хаагчийн тодорхойлолт',
  'Иргэний үнэмлэхийн лавлагаа',
  'Иргэний оршин суугаа газрын хаягийн бүртгэлийн лавлагаа',
  'Жолоочийн лавлагаа, мэдээлэл',
  'Автотээврийн хэрэгслийн торгуулийн мэдээлэл / 2026.01.10-с өмнөх/',
];

export default function SearchScreen() {
  const router = useRouter();
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [recentList, setRecentList] = useState(RECENT_SEARCHES);

  const headerAnim = useRef(new Animated.Value(0)).current;
  const recentAnim = useRef(new Animated.Value(0)).current;
  const trendAnims = useRef(TRENDING.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 300);

    Animated.sequence([
      Animated.timing(headerAnim, { toValue: 1, duration: 300, useNativeDriver: true }),
      Animated.timing(recentAnim, { toValue: 1, duration: 280, useNativeDriver: true }),
      Animated.stagger(
        60,
        trendAnims.map((a) =>
          Animated.timing(a, { toValue: 1, duration: 280, useNativeDriver: true })
        )
      ),
    ]).start();

    return () => clearTimeout(t);
  }, []);

  const fadeUp = (anim, dy = 14) => ({
    opacity: anim,
    transform: [
      { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [dy, 0] }) },
    ],
  });

  const handleChangeText = useCallback(
    (text) => {
      setQuery(text);
      if (text.trim().length > 0) {
        router.push({ pathname: '/search-results', params: { q: text } });
      }
    },
    [router]
  );

  const removeRecent = useCallback((item) => {
    setRecentList((prev) => prev.filter((r) => r !== item));
  }, []);

  const handleTrending = useCallback(
    (text) => {
      router.push({ pathname: '/search-results', params: { q: text } });
    },
    [router]
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#EEF3FB" />

      {/* Search header */}
      <Animated.View style={[styles.header, fadeUp(headerAnim, -8)]}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <View style={styles.inputWrapper}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Үйлчилгээ хайх"
            placeholderTextColor="#8A9BB5"
            value={query}
            onChangeText={handleChangeText}
            returnKeyType="search"
            autoCapitalize="none"
            autoCorrect={false}
          />
          {query.length > 0 && (
            <TouchableOpacity
              onPress={() => setQuery('')}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Recent */}
        <Animated.View style={fadeUp(recentAnim)}>
          <Text style={styles.sectionTitle}>Сүүлд хайсан</Text>
          <View style={styles.tagsRow}>
            {recentList.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.recentTag}
                activeOpacity={0.75}
                onPress={() =>
                  router.push({ pathname: '/search-results', params: { q: item } })
                }
              >
                <Text style={styles.recentTagText}>{item}</Text>
                <TouchableOpacity
                  onPress={() => removeRecent(item)}
                  hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                >
                  <Text style={styles.recentTagClose}>✕</Text>
                </TouchableOpacity>
              </TouchableOpacity>
            ))}
          </View>
        </Animated.View>

        <View style={styles.divider} />

        {/* Trending */}
        <Text style={styles.sectionTitle}>Эрэлттэй</Text>
        {TRENDING.map((item, i) => (
          <Animated.View key={i} style={fadeUp(trendAnims[i])}>
            <TouchableOpacity
              style={styles.trendRow}
              activeOpacity={0.75}
              onPress={() => handleTrending(item)}
            >
              <Text style={styles.trendText} numberOfLines={2}>
                {item}
              </Text>
              <Text style={styles.trendArrow}>›</Text>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#EEF3FB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
  },
  backBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6E4F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 22,
    color: '#1A1A2E',
    lineHeight: 26,
    fontWeight: '300',
    marginLeft: -2,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: '#D6E4F7',
    gap: 8,
    shadowColor: '#1B4FBB',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: { fontSize: 16 },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A2E',
    paddingVertical: 0,
    fontWeight: '400',
  },
  clearIcon: {
    fontSize: 13,
    color: '#8A9BB5',
    fontWeight: '600',
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: '#E2EAF8',
    marginVertical: 20,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  recentTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#D6E4F7',
  },
  recentTagText: {
    fontSize: 13,
    color: '#1A1A2E',
    fontWeight: '500',
  },
  recentTagClose: {
    fontSize: 11,
    color: '#8A9BB5',
    fontWeight: '600',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2EAF8',
    gap: 12,
    shadowColor: '#1B4FBB',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  trendIconBox: {
    width: 34,
    height: 34,
    backgroundColor: '#FFF3C4',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trendIcon: { fontSize: 16 },
  trendText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A2E',
    fontWeight: '500',
    lineHeight: 20,
  },
  trendArrow: {
    fontSize: 20,
    color: '#8A9BB5',
    fontWeight: '300',
  },
});