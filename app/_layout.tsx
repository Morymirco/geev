import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColorScheme } from '@/hooks/useColorScheme';
import SplashScreen from './SplashScreen';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });
  const [showSplash, setShowSplash] = useState(true);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (loaded) {
      timeout = setTimeout(() => setShowSplash(false), 3000);
    }
    return () => clearTimeout(timeout);
  }, [loaded]);

  if (!loaded || showSplash) {
    return <SplashScreen />;
  }

  return (
    <>
      <View style={{ height: insets.top, backgroundColor: '#F9C846' }} />
      <StatusBar style="dark" />
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
      </ThemeProvider>
    </>
  );
}
