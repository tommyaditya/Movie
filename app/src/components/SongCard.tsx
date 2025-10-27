import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { Song } from '../api/data';

type Props = {
  song: Song;
  onPress: () => void;
};

export default function SongCard({ song, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      {song.img ? (
        <Image source={{ uri: song.img }} style={styles.thumbnail} />
      ) : (
        <View style={[styles.thumbnail, styles.thumbnailFallback]}>
          <Text style={styles.thumbnailFallbackText}>No Image</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>{song.name}</Text>
        <Text style={styles.artist}>{song.uNm}</Text>
        <Text style={styles.genre}>Electro</Text>
        <Text style={styles.score}>Score: 9</Text>
      </View>
      <TouchableOpacity style={styles.playButton}>
        <Ionicons name="play" size={20} color="#000" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 12,
    marginHorizontal: 12,
    marginVertical: 8,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  thumbnail: { width: 60, height: 60, borderRadius: 8, backgroundColor: '#f3f4f6' },
  thumbnailFallback: { justifyContent: 'center', alignItems: 'center' },
  thumbnailFallbackText: { color: '#9CA3AF', fontSize: 10 },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#000' },
  artist: { color: '#374151', marginTop: 2 },
  genre: { color: '#6B7280', marginTop: 2 },
  score: { color: '#10B981', marginTop: 2, fontWeight: '600' },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
