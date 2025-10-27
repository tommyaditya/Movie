import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import songsData from '../api/songs.json';

export default function SongDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const song = songsData.tracks.find(s => s._id === id);

  if (!song) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Song not found</Text>
      </View>
    );
  }

  const videoIdMatch = song.eId.match(/\/yt\/(.+)/);
  const videoId = videoIdMatch ? videoIdMatch[1] : '';
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <ScrollView style={styles.container}>

      {/* Song Cover and Info */}
      <View style={styles.songCard}>
        {song.img ? (
          <Image source={{ uri: song.img }} style={styles.songImage} />
        ) : (
          <View style={[styles.songImage, styles.imageFallback]}>
            <Text style={styles.fallbackText}>No Image</Text>
          </View>
        )}
        <View style={styles.songInfo}>
          <Text style={styles.songTitle}>{song.name}</Text>
          <Text style={styles.songArtist}>{song.uNm}</Text>
          <Text style={styles.songGenre}>{song.pl?.name || 'Electro'}</Text>
          <Text style={styles.songScore}>Score: {song.score || 'N/A'}</Text>
        </View>
      </View>

      {/* Video Player */}
      <View style={styles.videoSection}>
        <WebView
          source={{ uri: embedUrl }}
          style={styles.video}
          allowsFullscreenVideo
          javaScriptEnabled
          domStorageEnabled
        />
      </View>

      {/* Song Information Section */}
      <View style={styles.infoSection}>
        <Text style={styles.infoHeader}>Song Information</Text>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Title:</Text>
          <Text style={styles.infoValue}>{song.name}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Artist:</Text>
          <Text style={styles.infoValue}>{song.uNm}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Playlist:</Text>
          <Text style={styles.infoValue}>{song.pl?.name || 'Electro'}</Text>
        </View>
        <View style={styles.infoItem}>
          <Text style={styles.infoLabel}>Score:</Text>
          <Text style={styles.infoValue}>{song.score || 'N/A'}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  error: {
    color: '#ef4444',
    fontWeight: '600',
  },

  songCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  songImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    marginRight: 16,
  },
  imageFallback: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
  },
  fallbackText: {
    color: '#9CA3AF',
    fontSize: 12,
  },
  songInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  songTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  songArtist: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 4,
  },
  songGenre: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 4,
  },
  songScore: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  videoSection: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  video: {
    width: '100%',
    height: 200,
    backgroundColor: '#000',
    borderRadius: 8,
  },
  playButton: {
    backgroundColor: '#1e40af',
    padding: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 8,
  },
  playButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  infoSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  infoHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f3f4f6',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: '600',
    color: '#374151',
  },
  infoValue: {
    color: '#000',
  },
});
