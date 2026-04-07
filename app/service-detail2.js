import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const CHANNEL_ICONS = {
  mobile: '📱',
  desktop: '🖥️',
  person: '👤',
};

export default function ServiceDetail2Screen() {
  const router = useRouter();
  const { title } = useLocalSearchParams();
  const { id } = useLocalSearchParams();
  const pageAnim = useRef(new Animated.Value(0)).current;
  const btnAnim = useRef(new Animated.Value(0)).current;
  const aboutAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(pageAnim, {
        toValue: 1,
        duration: 340,
        useNativeDriver: true,
      }),
      Animated.timing(aboutAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(btnAnim, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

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

  const serviceTitle =
    title || 'Нийгмийн даатгалын шимтгэл төлөлтийн лавлагаа';

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={fadeUp(pageAnim)}>
          {/* Title */}
          <Text style={styles.title}>{serviceTitle}</Text>

          {/* Dashed divider */}
          <View style={styles.dashedDivider} />

          {/* Duration & price */}
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaLabel}>Хугацаа</Text>
              <Text style={styles.metaValue}>Шууд</Text>
            </View>
            <View style={styles.freeBadge}>
              <Text style={styles.freeBadgeText}>Төлбөргүй</Text>
            </View>
          </View>

          <View style={styles.solidDivider} />

          {/* Channels */}
          <View style={styles.channelsRow}>
            <Text style={styles.channelsLabel}>
              Үйлчилгээ авах боломжтой сувгууд
            </Text>
            <View style={styles.channelIcons}>
              {['mobile', 'desktop', 'person'].map((ch) => (
                <View key={ch} style={styles.channelIconBox}>
                  <Text style={styles.channelIcon}>{CHANNEL_ICONS[ch]}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.solidDivider} />

          {/* Provider */}
          <Text style={styles.sectionTitle}>Үйлчилгээ үзүүлэгч байгууллага</Text>

          <View style={styles.providerCard}>
            <Text style={styles.providerName}>
              Нийгмийн даатгалын ерөнхий газар
            </Text>

            <View style={styles.providerRow}>
              <View style={styles.providerIconBox}>
                <Text style={styles.providerIcon}>📞</Text>
              </View>
              <Text style={styles.providerText}>7777-1289</Text>
            </View>

            <View style={styles.providerRow}>
              <View style={styles.providerIconBox}>
                <Text style={styles.providerIcon}>📍</Text>
              </View>
              <Text style={styles.providerText}>
                Бага тойруу 13/1, Нийгмийн даатгалын ерөнхий газар
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* About section — separate animation */}
        <Animated.View style={[{ marginTop: 20 }, fadeUp(aboutAnim, 20)]}>
          <Text style={styles.sectionTitle}>Үйлчилгээний тухай</Text>

          <View style={styles.aboutCard}>
            <Text style={styles.aboutTitle}>{serviceTitle}</Text>
            <View style={styles.aboutDivider} />
            <Text style={styles.aboutBody}>
              2000 оноос өмнө төлөгдсөн нийгмийн даатгалын шимтгэл
              төлөлтийн лавлагаа системээс гарахгүй.
            </Text>
            <Text style={styles.aboutBody}>
              Даатгалын нэгдсэн систем нэвтрүүлж байгаатай холбоотой 2023
              оны 12 сарын 31-ний байдлаарх тодорхойлолтыг Е-Mongolia
              системээр хэвийн авах боломжтой.
            </Text>
          </View>
        </Animated.View>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* CTA */}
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
          style={styles.ctaBtn}
          activeOpacity={0.85}
          onPress={() => router.push('/year-form')}
        >
          <Text style={styles.ctaBtnText}>Үйлчилгээ авах</Text>
        </TouchableOpacity>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  backBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#F5F8FE',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6E4F7',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },

  backIcon: {
    fontSize: 22,
    color: '#1A1A2E',
    lineHeight: 26,
    fontWeight: '300',
    marginLeft: -2,
  },

  scroll: { flex: 1 },

  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1A1A2E',
    lineHeight: 26,
    marginBottom: 16,
  },

  dashedDivider: {
    height: 1,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#D6E4F7',
    marginBottom: 16,
  },

  solidDivider: {
    height: 1,
    backgroundColor: '#E2EAF8',
    marginVertical: 16,
  },

  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  metaLabel: {
    fontSize: 12,
    color: '#8A9BB5',
    fontWeight: '500',
    marginBottom: 2,
  },

  metaValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B4FBB',
  },

  freeBadge: {
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  freeBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A5568',
  },

  channelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  channelsLabel: {
    fontSize: 13,
    color: '#4A5568',
    flex: 1,
    marginRight: 12,
  },

  channelIcons: {
    flexDirection: 'row',
    gap: 4,
  },

  channelIconBox: {
    width: 30,
    height: 30,
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  channelIcon: { fontSize: 15 },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 12,
  },

  providerCard: {
    backgroundColor: '#F5F8FE',
    borderRadius: 16,
    padding: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: '#E2EAF8',
  },

  providerName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1B4FBB',
  },

  providerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },

  providerIconBox: {
    width: 30,
    height: 30,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E2EAF8',
  },

  providerIcon: { fontSize: 15 },

  providerText: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A2E',
    lineHeight: 20,
    paddingTop: 4,
  },

  // About
  aboutCard: {
    backgroundColor: '#F5F8FE',
    borderRadius: 16,
    padding: 16,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E2EAF8',
  },

  aboutTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 20,
  },

  aboutDivider: {
    height: 1,
    backgroundColor: '#E2EAF8',
  },

  aboutBody: {
    fontSize: 13,
    color: '#4A5568',
    lineHeight: 20,
  },

  // CTA
  btnWrapper: {
    paddingHorizontal: 20,
    paddingBottom: 28,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E2EAF8',
  },

  ctaBtn: {
    width: '100%',
    height: 54,
    borderRadius: 14,
    backgroundColor: '#1B4FBB',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1B4FBB',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  ctaBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});