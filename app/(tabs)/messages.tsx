import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const CONTACT = {
  avatar: 'https://i.imgur.com/0y0y0y0.png', // Remplace par le logo Geev ou une vraie photo
  name: 'Emma de Geev',
  subtitle: 'Pas de nouveau message',
};

const TABS = [
  { key: 'dons', label: 'Dons' },
  { key: 'adoptions', label: 'Adoptions' },
];

const ACCORDIONS = [
  { key: 'contactes', label: 'Dons contactés', count: 0 },
  { key: 'reserves', label: 'Dons réservés', count: 0 },
  { key: 'finalises', label: 'Dons finalisés', count: 0 },
];

export default function MessagesScreen() {
  const [activeTab, setActiveTab] = useState('dons');
  const [openAccordions, setOpenAccordions] = useState<{ [key: string]: boolean }>({});

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
      </View>

      {/* Bloc contact */}
      <View style={styles.contactCard}>
        <Image source={{ uri: CONTACT.avatar }} style={styles.avatar} />
        <View>
          <Text style={styles.contactName}>{CONTACT.name}</Text>
          <Text style={styles.contactSubtitle}>{CONTACT.subtitle}</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsRow}>
        {TABS.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={styles.tabBtn}
            onPress={() => setActiveTab(tab.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>{tab.label}</Text>
            {activeTab === tab.key && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Accordéons */}
      <View style={styles.accordionList}>
        {ACCORDIONS.map((acc) => (
          <View key={acc.key}>
            <TouchableOpacity
              style={styles.accordionHeader}
              onPress={() => toggleAccordion(acc.key)}
              activeOpacity={0.7}
            >
              <Text style={styles.accordionLabel}>{acc.label} ({acc.count})</Text>
              <Ionicons
                name={openAccordions[acc.key] ? 'chevron-up' : 'chevron-down'}
                size={22}
                color="#222"
              />
            </TouchableOpacity>
            {/* Accordéon contenu (vide ici) */}
            {openAccordions[acc.key] && (
              <View style={styles.accordionContent}>
                <Text style={styles.accordionEmpty}>Aucun message pour l'instant</Text>
              </View>
            )}
            <View style={styles.accordionSeparator} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 8,
  },
  header: {
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F3F3',
    marginBottom: 2,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 12,
    backgroundColor: '#eee',
  },
  contactName: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#222',
  },
  contactSubtitle: {
    color: '#aaa',
    fontSize: 13,
    marginTop: 2,
  },
  tabsRow: {
    flexDirection: 'row',
    marginTop: 10,
    marginBottom: 8,
    marginLeft: 16,
  },
  tabBtn: {
    marginRight: 24,
    alignItems: 'center',
  },
  tabLabel: {
    fontSize: 16,
    color: '#bbb',
    fontWeight: 'bold',
  },
  tabLabelActive: {
    color: '#222',
  },
  tabUnderline: {
    height: 3,
    width: 32,
    backgroundColor: '#F9C846',
    borderRadius: 2,
    marginTop: 2,
  },
  accordionList: {
    marginTop: 8,
  },
  accordionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#fff',
  },
  accordionLabel: {
    fontSize: 16,
    color: '#222',
    fontWeight: '500',
  },
  accordionContent: {
    backgroundColor: '#F9F9F9',
    paddingHorizontal: 32,
    paddingVertical: 12,
  },
  accordionEmpty: {
    color: '#aaa',
    fontSize: 14,
    fontStyle: 'italic',
  },
  accordionSeparator: {
    height: 1,
    backgroundColor: '#F3F3F3',
    marginLeft: 16,
  },
}); 