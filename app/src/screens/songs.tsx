import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Animated, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { getSongs, Song } from '../api/data';
import BottomNavigation from '../components/BottomNavigation';
import SongCard from '../components/SongCard';

export default function SongListScreen() {
  const router = useRouter();
  const [data, setData] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fadeAnim = useState(new Animated.Value(0))[0];

  const load = async () => {
    try {
      setError(null);
      const songs = await getSongs();
      setData(songs);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }).start();
    } catch (e: any) {
      setError(e.message || 'Failed to load');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.center}>
          <ActivityIndicator />
          <Text style={styles.muted}>Loading songs…</Text>
        </View>
        <BottomNavigation />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.error}>Error: {error}</Text>
          <Text style={styles.muted}>Pull to retry.</Text>
        </View>
        <BottomNavigation />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.list, { opacity: fadeAnim }]}>
        <FlatList
          contentContainerStyle={{ paddingVertical: 8 }}
          data={data}
          keyExtractor={(item) => item._id}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <SongCard
              song={item}
              onPress={() =>
                router.push({ pathname: '/src/screens/song-detail', params: { id: item._id } })
              }
            />
          )}
          ListHeaderComponent={
            <View style={styles.headerContainer}>
              <Text style={styles.header}>Songs</Text>
              <Text style={styles.subheader}>Hot Electro Songs</Text>
            </View>
          }
        />
      </Animated.View>
      <BottomNavigation />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  list: { flex: 1 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  muted: { color: '#6B7280', marginTop: 8 },
  error: { color: '#ef4444', fontWeight: '600' },
  headerContainer: { paddingHorizontal: 16, paddingVertical: 16 },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
  },
  subheader: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginTop: 4,
  },
});
