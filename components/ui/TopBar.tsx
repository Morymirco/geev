import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface TopBarProps {
  location: string;
  radius: string;
  bananas: number;
  onLocationPress?: () => void;
  onBananaPress?: () => void;
  onNotificationPress?: () => void;
  onSearchPress?: () => void;
}

export function TopBar({
  location,
  radius,
  bananas,
  onLocationPress,
  onBananaPress,
  onNotificationPress,
  onSearchPress,
}: TopBarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Text style={[styles.logo, { color: '#F9C846' }]}>Geev</Text>
      {/* Localisation */}
      <TouchableOpacity style={styles.locationContainer} onPress={onLocationPress} activeOpacity={0.7}>
        <Text style={styles.locationText}>{location} - {radius}</Text>
        <Ionicons name="chevron-down" size={16} color={colors.icon} />
      </TouchableOpacity>
      {/* Actions */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.bananaContainer} onPress={onBananaPress} activeOpacity={0.7}>
          <Image source={require('@/assets/images/banana.jpeg')} style={styles.bananaIcon} />
          <View style={styles.bananaBadge}>
            <Text style={styles.bananaText}>{bananas}</Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity onPress={onNotificationPress} style={styles.iconButton} activeOpacity={0.7}>
          <Ionicons name="notifications-outline" size={22} color={colors.icon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={onSearchPress} style={styles.iconButton} activeOpacity={0.7}>
          <Ionicons name="search-outline" size={22} color={colors.icon} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
    backgroundColor: '#fff',
  },
  logo: {
    fontFamily: 'SpaceMono-Regular',
    fontSize: 26,
    fontWeight: 'bold',
    marginRight: 8,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F6F6',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 8,
  },
  locationText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#222',
    marginRight: 4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bananaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
    position: 'relative',
  },
  bananaIcon: {
    width: 26,
    height: 26,
    resizeMode: 'contain',
  },
  bananaBadge: {
    position: 'absolute',
    top: -6,
    right: -10,
    backgroundColor: '#F9C846',
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    minWidth: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bananaText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#222',
  },
  iconButton: {
    marginLeft: 6,
    padding: 4,
  },
}); 