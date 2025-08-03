import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/ThemedText';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';

export interface Filter {
  id: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}

interface FilterBarProps {
  filters: Filter[];
  selectedFilters: string[];
  onFilterPress: (filterId: string) => void;
  onClearAll: () => void;
}

export function FilterBar({ filters, selectedFilters, onFilterPress, onClearAll }: FilterBarProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {filters.map((filter) => {
          const isSelected = selectedFilters.includes(filter.id);
          return (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterButton,
                {
                  backgroundColor: isSelected ? colors.tint : 'transparent',
                  borderColor: isSelected ? colors.tint : colors.icon,
                },
              ]}
              onPress={() => onFilterPress(filter.id)}
              activeOpacity={0.7}
            >
              <Ionicons
                name={filter.icon}
                size={16}
                color={isSelected ? '#fff' : colors.icon}
              />
              <ThemedText
                style={[
                  styles.filterText,
                  {
                    color: isSelected ? '#fff' : colors.text,
                  },
                ]}
              >
                {filter.label}
              </ThemedText>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
      
      {selectedFilters.length > 0 && (
        <TouchableOpacity
          style={styles.clearButton}
          onPress={onClearAll}
          activeOpacity={0.7}
        >
          <ThemedText style={[styles.clearText, { color: colors.tint }]}>
            Effacer
          </ThemedText>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  scrollContent: {
    paddingRight: 16,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginRight: 8,
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
  },
}); 