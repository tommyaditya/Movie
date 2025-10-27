import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="src/screens/songs" options={{ headerShown: false }} />
      <Stack.Screen name="src/screens/movie-detail" options={{ title: 'Movie Detail' }} />
      <Stack.Screen name="src/screens/song-detail" options={{ title: 'Song Detail' }} />
    </Stack>
  );
}
