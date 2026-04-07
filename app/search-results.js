import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const RESULTS = [
  {
    id: '1',
    title: 'Ажил олгогчийн нийгмийн даатгалын шимтгэл төлөлтийн лавлагаа',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '10',
    title: 'Төрийн албанд ажиллаж буй албан хаагчийн тодорхойлолт',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '2',
    title: 'Нийгмийн даатгалын шимтгэл төлөлтийн лавлагаа (гадаад хэлээр)',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '3',
    title: 'Нийгмийн халамжийн хөгжлийн бэрхшээлтэй иргэний тэтгэвэр',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '4',
    title: 'Нийгмийн даатгал төлж байсан эсэх тодорхойлолт',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '5',
    title: 'Нийгмийн даатгалын шимтгэл төлөлтийн лавлагаа',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '6',
    title: 'Нийгмийн халамжийн үйлчилгээний мэдээлэл',
    free: true,
    channels: ['mobile', 'desktop'],
  },
  {
    id: '7',
    title: 'Нийгмийн даатгалын шимтгэл тооцох лавлагаа',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
  {
    id: '8',
    title: 'Нийгмийн даатгалын тэтгэвэр тооцох лавлагаа',
    free: true,
    channels: ['desktop', 'person'],
  },
  {
    id: '9',
    title: 'Нийгмийн халамжийн тэтгэмж авах эрхийн лавлагаа',
    free: true,
    channels: ['mobile', 'desktop', 'person'],
  },
];

const CHANNEL_ICONS = {
  mobile: '📱',
  desktop: '🖥️',
  person: '👤',
};

export default function SearchResultsScreen() {
  const router = useRouter();
  const { q } = useLocalSearchParams();

  const headerAnim = useRef(new Animated.Value(0)).current;
  const listAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 280,
        useNativeDriver: true,
      }),
      Animated.timing(listAnim, {
        toValue: 1,
        duration: 320,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handleItemPress = (item) => {
    router.push({
      pathname: '/service-detail',
      params: { id: item.id, title: item.title },
    });
  };

  const renderItem = ({ item, index }) => (
    <Animated.View
      style={{
        opacity: listAnim,
        transform: [
          {
            translateY: listAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [16 + index * 4, 0],
            }),
          },
        ],
      }}
    >
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.75}
        onPress={() => handleItemPress(item)}
      >
        {/* Top row */}
        <View style={styles.cardTop}>
          <View style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>Төлбөргүй</Text>
          </View>
          <TouchableOpacity hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Text style={styles.bookmarkIcon}>🔖</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <Text style={styles.cardTitle}>{item.title}</Text>

        {/* Bottom row */}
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
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#EEF3FB" />

      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: headerAnim,
            transform: [
              {
                translateY: headerAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [-8, 0],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.searchBar}
          activeOpacity={0.8}
          onPress={() => router.back()}
        >
          <Text style={styles.searchIcon}>🔍</Text>
          <Text style={styles.searchQuery} numberOfLines={1}>
            {q || 'нийгмийн'}
          </Text>
          <TouchableOpacity
            onPress={() => router.back()}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>

      {/* Result count */}
      <Animated.View
        style={[
          styles.countRow,
          {
            opacity: listAnim,
          },
        ]}
      >
        <Text style={styles.countText}>
          Нийт илэрц:{' '}
          <Text style={styles.countNum}>{RESULTS.length}</Text>
        </Text>
      </Animated.View>

      {/* List */}
      <FlatList
        data={RESULTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#EEF3FB',
  },

  // Header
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

  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 28,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1.5,
    borderColor: '#1B4FBB',
    gap: 8,
    shadowColor: '#1B4FBB',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
  },

  searchIcon: { fontSize: 15 },

  searchQuery: {
    flex: 1,
    fontSize: 15,
    color: '#1A1A2E',
    fontWeight: '500',
  },

  clearIcon: {
    fontSize: 13,
    color: '#8A9BB5',
    fontWeight: '600',
  },

  // Count
  countRow: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    paddingTop: 2,
  },

  countText: {
    fontSize: 14,
    color: '#4A5568',
    fontWeight: '500',
  },

  countNum: {
    color: '#1B4FBB',
    fontWeight: '700',
  },

  // List
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2EAF8',
    gap: 10,
    shadowColor: '#1B4FBB',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },

  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  freeBadge: {
    backgroundColor: '#E8F5E9',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },

  freeBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2E7D32',
  },

  bookmarkIcon: {
    fontSize: 18,
    opacity: 0.4,
  },

  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 22,
  },

  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  channelLabel: {
    fontSize: 11,
    color: '#8A9BB5',
    flex: 1,
    marginRight: 8,
  },

  channelIcons: {
    flexDirection: 'row',
    gap: 4,
  },

  channelIconBox: {
    width: 28,
    height: 28,
    backgroundColor: '#E8F5E9',
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
  },

  channelIcon: {
    fontSize: 14,
  },
});