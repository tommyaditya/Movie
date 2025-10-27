import { Ionicons } from '@expo/vector-icons';
import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function BottomNavigation() {
  const router = useRouter();
  const pathname = usePathname();

  const isMoviesActive = pathname === '/' || pathname === '/index' || pathname.startsWith('/src/screens/movie-detail');
  const isSongsActive = pathname === '/src/screens/songs' || pathname.startsWith('/src/screens/song-detail');

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.tab}
        onPress={() => router.push('/')}
      >
        <Ionicons
          name="film"
          size={24}
          color={isMoviesActive ? '#000' : '#6B7280'}
        />
        <Text style={[styles.tabText, { color: isMoviesActive ? '#000' : '#6B7280' }]}>
          Movies
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.tab}
        onPress={() => router.push('/src/screens/songs')}
      >
        <Ionicons
          name="musical-notes"
          size={24}
          color={isSongsActive ? '#000' : '#6B7280'}
        />
        <Text style={[styles.tabText, { color: isSongsActive ? '#000' : '#6B7280' }]}>
          Songs
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabText: {
    fontSize: 12,
    marginTop: 4,
  },
});
