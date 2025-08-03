import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

// Don mocké (à remplacer par navigation/paramètres réels)
const MOCK_DON = {
  id: '1',
  title: 'Bac et colonne de douche',
  category: 'Autre équipement de la maison',
  condition: 'Bon état',
  posted: 'il y a 3 h',
  bumped: 'il y a 42 min.',
  description: 'Bac à douche blanc 89,2 cm x 89,2 cm x 6 cm (hauteur) + Colonne de Douche.',
  co2: '3,5kg',
  images: [
    'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80',
  ],
  donor: {
    initials: 'ED',
    name: 'Evelyne D.',
    rating: null,
    avatar: null,
  },
};

export default function DonationDetailScreen() {
  const router = useRouter();
  // const { id } = useLocalSearchParams(); // Pour navigation réelle
  const don = MOCK_DON;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      {/* Image principale + header */}
      <View style={styles.imageContainer}>
        <Image source={{ uri: don.images[0] }} style={styles.image} resizeMode="cover" />
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={26} color="#222" />
        </TouchableOpacity>
        <View style={styles.badgeContact}>
          <Ionicons name="person-add-outline" size={18} color="#222" style={{ marginRight: 4 }} />
          <Text style={styles.badgeContactText}>Soyez le 1er à contacter</Text>
        </View>
        <View style={styles.dotsContainer}>
          <View style={styles.dotActive} />
        </View>
      </View>

      {/* Titre et infos */}
      <View style={styles.contentBlock}>
        <Text style={styles.title}>{don.title}</Text>
        <Text style={styles.subtitle}>{don.category} · {don.condition}</Text>
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={16} color="#888" style={{ marginRight: 4 }} />
          <Text style={styles.infoText}>Don posté {don.posted}</Text>
          <Text style={styles.dotSep}>·</Text>
          <Text style={styles.infoText}>Remonté {don.bumped}</Text>
        </View>
      </View>

      {/* Description */}
      <View style={styles.contentBlock}>
        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{don.description}</Text>
        <Text style={styles.co2}><Text style={styles.co2Label}>Émissions CO₂ évitées :</Text> {don.co2}</Text>
      </View>

      {/* Actions */}
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.actionBtn}><Ionicons name="heart-outline" size={24} color="#888" /></TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn}><Ionicons name="share-outline" size={24} color="#888" /></TouchableOpacity>
      </View>

      {/* Bloc donneur */}
      <View style={styles.donorCard}>
        {don.donor.avatar ? (
          <Image source={{ uri: don.donor.avatar }} style={styles.donorAvatar} />
        ) : (
          <View style={styles.donorAvatarFallback}>
            <Text style={styles.donorInitials}>{don.donor.initials}</Text>
          </View>
        )}
        <View style={{ flex: 1 }}>
          <Text style={styles.donorName}>{don.donor.name}</Text>
          <Text style={styles.donorRating}>Aucun avis</Text>
        </View>
        <TouchableOpacity style={styles.contactBtn}>
          <Text style={styles.contactBtnText}>Contacter</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    width: '100%',
    height: width * 0.7,
    position: 'relative',
    backgroundColor: '#eee',
    marginBottom: 8,
  },
  image: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },
  backBtn: {
    position: 'absolute',
    top: 18,
    left: 14,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  badgeContact: {
    position: 'absolute',
    top: 22,
    right: 14,
    backgroundColor: '#fff',
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  badgeContactText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 14,
  },
  dotsContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dotActive: {
    width: 28,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  contentBlock: {
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 15,
    color: '#888',
    marginBottom: 6,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  infoText: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  dotSep: {
    color: '#888',
    marginHorizontal: 8,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 4,
  },
  description: {
    fontSize: 15,
    color: '#222',
    marginBottom: 8,
  },
  co2: {
    fontSize: 14,
    color: '#222',
    marginTop: 2,
  },
  co2Label: {
    color: '#888',
    fontWeight: 'bold',
  },
  actionBar: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 18,
    marginBottom: 10,
  },
  actionBtn: {
    marginLeft: 18,
  },
  donorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    marginHorizontal: 14,
    marginTop: 8,
    padding: 14,
    borderWidth: 1,
    borderColor: '#F3F3F3',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  donorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 14,
    backgroundColor: '#eee',
  },
  donorAvatarFallback: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 14,
    backgroundColor: '#F9C846',
    alignItems: 'center',
    justifyContent: 'center',
  },
  donorInitials: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  donorName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  donorRating: {
    color: '#aaa',
    fontSize: 13,
    marginTop: 2,
  },
  contactBtn: {
    backgroundColor: '#F9C846',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginLeft: 8,
  },
  contactBtnText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 15,
  },
}); 