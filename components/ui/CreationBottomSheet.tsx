import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CreationBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (type: 'objets' | 'nourriture') => void;
}

export default function CreationBottomSheet({ visible, onClose, onSelect }: CreationBottomSheetProps) {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose} />
      <View style={styles.sheet}>
        <Text style={styles.title}>Choisissez votre univers</Text>
        <TouchableOpacity style={styles.option} onPress={() => onSelect('objets')}>
          <MaterialCommunityIcons name="sofa-outline" size={26} color="#222" style={styles.optionIcon} />
          <Text style={styles.optionLabel}>Objets</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.option} onPress={() => onSelect('nourriture')}>
          <Ionicons name="restaurant-outline" size={26} color="#222" style={styles.optionIcon} />
          <Text style={styles.optionLabel}>Nourriture</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.32)',
  },
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#fff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingTop: 20,
    paddingBottom: 32,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -2 },
    elevation: 8,
  },
  title: {
    color: '#aaa',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 18,
    textAlign: 'left',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  optionIcon: {
    marginRight: 16,
  },
  optionLabel: {
    fontSize: 18,
    color: '#222',
    fontWeight: '500',
  },
}); 