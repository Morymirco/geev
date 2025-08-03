import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export interface Category {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

interface CategoryBarProps {
  categories: Category[];
  onCategoryPress: (categoryId: string) => void;
  onMorePress?: () => void;
  selectedCategory?: string;
}

export function CategoryBar({ categories, onCategoryPress, onMorePress, selectedCategory }: CategoryBarProps) {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.categoryButton, selectedCategory === cat.id && styles.selectedCategory]}
            onPress={() => onCategoryPress(cat.id)}
            activeOpacity={0.7}
          >
            <View style={styles.iconCircle}>
              <Ionicons name={cat.icon} size={22} color={selectedCategory === cat.id ? '#fff' : '#222'} />
            </View>
            <Text style={[styles.label, selectedCategory === cat.id && styles.selectedLabel]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
        <TouchableOpacity style={styles.moreButton} onPress={onMorePress} activeOpacity={0.7}>
          <View style={styles.iconCircle}>
            <Ionicons name="ellipsis-horizontal" size={22} color="#222" />
          </View>
          <Text style={styles.label}>Voir plus</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  scrollContent: {
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  categoryButton: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
  selectedCategory: {
    // effet visuel sur sélection
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F9F6ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  label: {
    fontSize: 13,
    color: '#222',
    fontWeight: '500',
  },
  selectedLabel: {
    color: '#F9C846',
    fontWeight: 'bold',
  },
  moreButton: {
    alignItems: 'center',
    marginHorizontal: 8,
  },
}); 