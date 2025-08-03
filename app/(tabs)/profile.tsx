import { FontAwesome5, Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const AVATAR_URL = 'https://randomuser.me/api/portraits/men/1.jpg';

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Image source={{ uri: AVATAR_URL }} style={styles.avatar} />
        <View style={{ flex: 1 }}>
          <Text style={styles.name}>MORY K.</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Text style={styles.profileBtnText}>Voir profil</Text>
        </TouchableOpacity>
      </View>

      {/* Formule */}
      <TouchableOpacity style={styles.formuleCard} activeOpacity={0.8}>
        <Text style={styles.formuleLabel}>Ma formule</Text>
        <View style={styles.geevPlusBadge}>
          <Text style={styles.geevPlusText}>Découvrir </Text>
          <Text style={styles.geevPlusLogo}>Geev</Text>
          <Text style={styles.geevPlusPlus}>+</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#888" style={{ marginLeft: 'auto' }} />
      </TouchableOpacity>

      {/* Statistiques */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="hand-heart-outline" size={28} color="#F9C846" />
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Don</Text>
        </View>
        <View style={styles.statCard}>
          <MaterialCommunityIcons name="handshake-outline" size={28} color="#F9C846" />
          <Text style={styles.statValue}>0</Text>
          <Text style={styles.statLabel}>Adoption</Text>
        </View>
      </View>

      {/* Compteur CO2 */}
      <TouchableOpacity style={styles.co2Card} activeOpacity={0.8}>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <FontAwesome5 name="globe-europe" size={24} color="#F9C846" style={{ marginRight: 8 }} />
          <Text style={styles.co2Title}>Faites monter le compteur !</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'flex-end', marginTop: 6 }}>
          <Text style={styles.co2Value}>0</Text>
          <Text style={styles.co2Unit}>g de CO₂e</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#888" style={styles.co2Chevron} />
      </TouchableOpacity>

      {/* Section Compte */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Compte</Text>
        <ProfileListItem icon={<MaterialCommunityIcons name="bullhorn-outline" size={22} color="#888" />} label="Mes annonces" />
        <ProfileListItem icon={<MaterialIcons name="emoji-events" size={22} color="#888" />} label="Mon niveau" />
        <ProfileListItem icon={<MaterialIcons name="star-outline" size={22} color="#888" />} label="Mes avis" />
        <ProfileListItem icon={<MaterialCommunityIcons name="gift-outline" size={22} color="#888" />} label="Mes parrainages" />
      </View>

      {/* Section Préférences */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Préférences</Text>
        <ProfileListItem icon={<MaterialIcons name="favorite-border" size={22} color="#888" />} label="Mes annonces favorites" />
        <ProfileListItem icon={<MaterialIcons name="save-alt" size={22} color="#888" />} label="Mes recherches sauvegardées" />
        <ProfileListItem icon={<Ionicons name="person-outline" size={22} color="#888" />} label="Mes Geevers suivis" />
      </View>
    </ScrollView>
  );
}

function ProfileListItem({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <TouchableOpacity style={styles.listItem} activeOpacity={0.7}>
      <View style={styles.listIcon}>{icon}</View>
      <Text style={styles.listLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color="#ccc" style={{ marginLeft: 'auto' }} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 14,
    backgroundColor: '#eee',
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  profileBtn: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#F9C846',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginLeft: 8,
  },
  profileBtnText: {
    color: '#F9C846',
    fontWeight: 'bold',
    fontSize: 14,
  },
  formuleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F3F3F3',
  },
  formuleLabel: {
    fontSize: 15,
    color: '#888',
    marginRight: 10,
  },
  geevPlusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F9C846',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 10,
    backgroundColor: '#fff',
  },
  geevPlusText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 14,
  },
  geevPlusLogo: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: 'SpaceMono-Regular',
    marginLeft: 2,
  },
  geevPlusPlus: {
    color: '#F9C846',
    fontWeight: 'bold',
    fontSize: 16,
    marginLeft: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 14,
    alignItems: 'center',
    paddingVertical: 18,
    marginHorizontal: 4,
    borderWidth: 1,
    borderColor: '#F3F3F3',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
    marginTop: 6,
  },
  statLabel: {
    fontSize: 13,
    color: '#888',
    marginTop: 2,
  },
  co2Card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 18,
    marginTop: 2,
    borderWidth: 1,
    borderColor: '#F3F3F3',
    position: 'relative',
  },
  co2Title: {
    fontSize: 15,
    color: '#888',
    fontWeight: '500',
  },
  co2Value: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginRight: 4,
  },
  co2Unit: {
    fontSize: 15,
    color: '#888',
    marginBottom: 2,
  },
  co2Chevron: {
    position: 'absolute',
    right: 10,
    top: 18,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 14,
    marginBottom: 18,
    paddingVertical: 8,
    paddingHorizontal: 0,
    borderWidth: 1,
    borderColor: '#F3F3F3',
  },
  sectionTitle: {
    fontSize: 15,
    color: '#aaa',
    fontWeight: 'bold',
    marginLeft: 16,
    marginBottom: 6,
    marginTop: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F3F3',
  },
  listIcon: {
    marginRight: 16,
  },
  listLabel: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
  },
}); 