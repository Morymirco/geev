import React, { useCallback, useState } from 'react';
import {
    Alert,
    Dimensions,
    FlatList,
    Image,
    RefreshControl,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Category, CategoryBar } from '@/components/ui/CategoryBar';
import { Donation, DonationCard } from '@/components/ui/DonationCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { TopBar } from '@/components/ui/TopBar';
import { Colors } from '@/constants/Colors';
import { useColorScheme } from '@/hooks/useColorScheme';
import { useDonations } from '@/hooks/useDonations';

const { width } = Dimensions.get('window');

// Catégories principales (exemple)
const categories: Category[] = [
  { id: 'Meubles', label: 'Meubles', icon: 'bed-outline' },
  { id: 'Maison', label: 'Maison', icon: 'home-outline' },
  { id: 'Électro', label: 'Électro', icon: 'phone-portrait-outline' },
  { id: 'Loisirs', label: 'Loisirs', icon: 'book-outline' },
];

// Bannière mock
const BANNER = {
  image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  title: '40% sur Geev+',
  subtitle: 'pour tout récupérer sans stress',
};

// Sélection mock
const SELECTION = [
  {
    id: '1',
    title: 'Bac et colonne de douche',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '2',
    title: 'RECHERCHE dressing',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: '3',
    title: 'Gigoteuse chaude',
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=400&q=80',
  },
];

function HomeHeader({
  selectedCategory,
  handleCategoryPress,
  handleMoreCategories,
  handleDonationPress,
  loading,
  colors,
  filteredDonations,
}: any) {
  // --- Bannière + slider dot ---
  const renderBanner = () => (
    <View style={styles.bannerContainer}>
      <Image source={{ uri: BANNER.image }} style={styles.bannerImage} resizeMode="cover" />
      <View style={styles.bannerOverlay} />
      <View style={styles.bannerTextContainer}>
        <Text style={styles.bannerTitle}>{BANNER.title}</Text>
        <Text style={styles.bannerSubtitle}>{BANNER.subtitle}</Text>
      </View>
      <View style={styles.sliderDotContainer}>
        <View style={styles.sliderDotActive} />
      </View>
    </View>
  );

  // --- Sélection pour vous ---
  const renderSelectionCard = ({ item }: { item: typeof SELECTION[0] }) => (
    <View style={styles.selectionCard}>
      <Image source={{ uri: item.image }} style={styles.selectionImage} resizeMode="cover" />
      <Text style={styles.selectionTitle} numberOfLines={2}>{item.title}</Text>
    </View>
  );

  return (
    <>
      {renderBanner()}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Notre sélection pour vous</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.sectionSeeAll}>Voir tout</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.sectionSubtitle}>Des pépites à découvrir plus loin</Text>
      <FlatList
        data={SELECTION}
        renderItem={renderSelectionCard}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.selectionList}
      />
      {/* Ici tu peux ajouter d'autres sections statiques si besoin */}
      <View style={{ height: 12 }} />
      <Text style={styles.sectionTitle}>Tous les dons</Text>
      <View style={{ height: 8 }} />
    </>
  );
}

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  
  const {
    donations,
    loading,
    error,
    refreshing,
    onRefresh,
    filterDonationsByCategory,
  } = useDonations();

  const [filteredDonations, setFilteredDonations] = useState<Donation[]>(donations);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);

  // Appliquer les filtres de catégorie
  const applyCategoryFilter = useCallback((categoryId: string | undefined) => {
    if (!categoryId) {
      setFilteredDonations(donations);
    } else {
      const filtered = filterDonationsByCategory(categoryId);
      setFilteredDonations(filtered);
    }
  }, [donations, filterDonationsByCategory]);



  // Gérer la sélection d'une catégorie principale
  const handleCategoryPress = (categoryId: string) => {
    setSelectedCategory(categoryId);
    applyCategoryFilter(categoryId);
  };

  // Gérer le bouton "Voir plus"
  const handleMoreCategories = () => {
    Alert.alert('Voir plus', 'Affichage de toutes les catégories à venir.');
  };

  // Gérer le clic sur un don
  const handleDonationPress = useCallback((donation: Donation) => {
    // TODO: Naviguer vers la page de détail du don
    Alert.alert(
      'Détails du don',
      `Voulez-vous voir les détails de "${donation.title}" ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Voir', onPress: () => console.log('Voir détails:', donation.id) },
      ]
    );
  }, []);

  // Gérer le clic sur le bouton de création
  const handleCreatePress = useCallback(() => {
    // TODO: Naviguer vers la page de création de don
    Alert.alert(
      'Créer un don',
      'Voulez-vous créer une nouvelle annonce ?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Créer', onPress: () => console.log('Créer un don') },
      ]
    );
  }, []);

  // Rendu d'un élément de la liste
  const renderDonationItem = useCallback(({ item }: { item: Donation }) => (
    <DonationCard donation={item} onPress={handleDonationPress} />
  ), [handleDonationPress]);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      <TopBar
        location="Compiègne"
        radius="20km"
        bananas={10}
        onLocationPress={() => Alert.alert('Changer de lieu')}
        onBananaPress={() => Alert.alert('Mes bananes')}
        onNotificationPress={() => Alert.alert('Notifications')}
        onSearchPress={() => {}}
      />
      <CategoryBar
        categories={categories}
        onCategoryPress={handleCategoryPress}
        onMorePress={handleMoreCategories}
        selectedCategory={selectedCategory}
      />
      <FlatList
        data={filteredDonations}
        renderItem={renderDonationItem}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <HomeHeader
            selectedCategory={selectedCategory}
            handleCategoryPress={handleCategoryPress}
            handleMoreCategories={handleMoreCategories}
            handleDonationPress={handleDonationPress}
            loading={loading}
            colors={colors}
            filteredDonations={filteredDonations}
          />
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.tint}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={loading ? <LoadingSpinner message="Chargement des dons..." /> : null}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
  },
  listContent: {
    paddingBottom: 20,
  },
  header: {
    paddingTop: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  createButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  cactusContainer: {
    marginBottom: 16,
    alignItems: 'center',
    justifyContent: 'center',
    height: 70,
    width: 80,
    position: 'relative',
  },
  emptyTitle: {
    marginTop: 8,
    marginBottom: 8,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    lineHeight: 20,
    marginBottom: 18,
  },
  createYellowButton: {
    backgroundColor: '#F9C846',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginTop: 8,
    shadowColor: '#F9C846',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 2,
  },
  createYellowButtonText: {
    color: '#222',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  errorState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingVertical: 64,
  },
  errorTitle: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  errorText: {
    textAlign: 'center',
    color: '#666',
    lineHeight: 20,
    marginBottom: 24,
  },
  retryButton: {
    borderWidth: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryText: {
    fontSize: 16,
    fontWeight: '600',
  },
  bannerContainer: {
    width: width - 32,
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 16,
    marginBottom: 12,
    position: 'relative',
    backgroundColor: '#eee',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  bannerTextContainer: {
    position: 'absolute',
    left: 20,
    top: 28,
  },
  bannerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 24,
    backgroundColor: '#2B3A2B',
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  bannerSubtitle: {
    color: '#fff',
    fontSize: 16,
    backgroundColor: '#1B4D3E',
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  sliderDotContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  sliderDotActive: {
    width: 32,
    height: 8,
    borderRadius: 8,
    backgroundColor: '#F9C846',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 18,
    marginHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222',
  },
  sectionSeeAll: {
    color: '#888',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionSubtitle: {
    marginHorizontal: 16,
    color: '#888',
    fontSize: 15,
    marginBottom: 8,
  },
  selectionList: {
    paddingLeft: 16,
    paddingRight: 4,
    marginBottom: 12,
  },
  selectionCard: {
    width: 160,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginRight: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3F3F3',
  },
  selectionImage: {
    width: '100%',
    height: 110,
    backgroundColor: '#eee',
  },
  selectionTitle: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
    padding: 10,
    paddingBottom: 12,
  },
});
