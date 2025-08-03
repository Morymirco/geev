import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export interface Donation {
  id: string;
  title: string;
  description: string;
  images: string[];
  category: string;
  condition: 'new' | 'like-new' | 'good' | 'fair';
  location: string;
  distance?: number;
  createdAt: string;
  donor: {
    id: string;
    name: string;
    avatar?: string;
    rating: number;
  };
}

interface DonationCardProps {
  donation: Donation;
  onPress: (donation: Donation) => void;
}

export function DonationCard({ donation, onPress }: DonationCardProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'new': return '#4CAF50';
      case 'like-new': return '#8BC34A';
      case 'good': return '#FF9800';
      case 'fair': return '#F44336';
      default: return colors.icon;
    }
  };

  const getConditionText = (condition: string) => {
    switch (condition) {
      case 'new': return 'Neuf';
      case 'like-new': return 'Comme neuf';
      case 'good': return 'Bon état';
      case 'fair': return 'Correct';
      default: return condition;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.background }]}
      onPress={() => onPress(donation)}
      activeOpacity={0.7}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: donation.images[0] }}
          style={styles.image}
          contentFit="cover"
          placeholder="LqI#fQ2s=Wjofayaejofayaejoffim"
        />
        <View style={styles.categoryBadge}>
          <ThemedText style={styles.categoryText}>{donation.category}</ThemedText>
        </View>
        <View style={[styles.conditionBadge, { backgroundColor: getConditionColor(donation.condition) }]}>
          <ThemedText style={styles.conditionText}>{getConditionText(donation.condition)}</ThemedText>
        </View>
      </View>
      
      <View style={styles.content}>
        <ThemedText type="subtitle" style={styles.title} numberOfLines={2}>
          {donation.title}
        </ThemedText>
        
        <ThemedText style={styles.description} numberOfLines={2}>
          {donation.description}
        </ThemedText>
        
        <View style={styles.footer}>
          <View style={styles.locationContainer}>
            <Ionicons name="location-outline" size={14} color={colors.icon} />
            <ThemedText style={styles.locationText}>
              {donation.location}
              {donation.distance && ` • ${donation.distance}km`}
            </ThemedText>
          </View>
          
          <View style={styles.donorContainer}>
            <Image
              source={{ uri: donation.donor.avatar }}
              style={styles.avatar}
              contentFit="cover"
            />
            <View style={styles.donorInfo}>
              <ThemedText style={styles.donorName}>{donation.donor.name}</ThemedText>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <ThemedText style={styles.rating}>{donation.donor.rating.toFixed(1)}</ThemedText>
              </View>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    height: 200,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  conditionBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  conditionText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  title: {
    marginBottom: 8,
    fontSize: 16,
    fontWeight: '600',
  },
  description: {
    marginBottom: 12,
    fontSize: 14,
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 4,
  },
  donorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 8,
  },
  donorInfo: {
    alignItems: 'flex-end',
  },
  donorName: {
    fontSize: 12,
    fontWeight: '500',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  rating: {
    fontSize: 11,
    marginLeft: 2,
    color: '#666',
  },
}); 