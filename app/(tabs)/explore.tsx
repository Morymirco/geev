import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    Image,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const { width } = Dimensions.get('window');

const TABS = [
  { key: 'objets', label: 'Objets', icon: <MaterialCommunityIcons name="sofa-outline" size={20} color="#222" /> },
  { key: 'nourriture', label: 'Nourriture', icon: <Ionicons name="restaurant-outline" size={20} color="#bbb" /> },
  { key: 'demandes', label: 'Demandes', icon: null },
];

const FILTERS = [
  { key: 'categories', label: 'Catégories', icon: <Ionicons name="options-outline" size={18} color="#222" /> },
  { key: 'non_reserve', label: 'Non réservé', icon: null },
  { key: 'geevplus', label: 'Geev+', icon: null },
];

const BANNER = {
  text: 'Geev+ à seulement 1,99€/mois !',
};

const HORIZONTAL_BANNER = {
  image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
  title: '40% sur Geev+',
  subtitle: 'pour tout récupérer sans stress',
};

const PRODUCTS = [
  {
    id: '1',
    title: '5 assiettes blanches',
    image: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80',
    time: '32min.',
    distance: '2,8 km',
  },
  {
    id: '2',
    title: 'Pour canari',
    image: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80',
    time: '33min.',
    distance: '20 km',
  },
];

export default function ExploreScreen() {
  const [activeTab, setActiveTab] = useState('objets');
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const toggleFilter = (key: string) => {
    setActiveFilters((prev) =>
      prev.includes(key) ? prev.filter((f) => f !== key) : [...prev, key]
    );
  };

  const renderHeader = () => (
    <>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.headerLocation}>
          <Text style={styles.headerLocationText}>Compiègne - 20km</Text>
          <Ionicons name="chevron-down" size={16} color="#222" />
        </TouchableOpacity>
        <View style={styles.headerActions}>
          <View style={styles.bananaContainer}>
            <MaterialCommunityIcons name="fruit-citrus" size={20} color="#F9C846" />
            <Text style={styles.bananaCount}>10</Text>
          </View>
          <TouchableOpacity style={styles.headerIconBtn}>
            <Ionicons name="search-outline" size={22} color="#222" />
          </TouchableOpacity>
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
            <View style={styles.tabIcon}>{tab.icon}</View>
            <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>{tab.label}</Text>
            {activeTab === tab.key && <View style={styles.tabUnderline} />}
          </TouchableOpacity>
        ))}
      </View>

      {/* Filtres */}
      <View style={styles.filtersRow}>
        {FILTERS.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[styles.filterChip, activeFilters.includes(filter.key) && styles.filterChipActive]}
            onPress={() => toggleFilter(filter.key)}
            activeOpacity={0.7}
          >
            {filter.icon}
            <Text style={[styles.filterLabel, activeFilters.includes(filter.key) && styles.filterLabelActive]}>{filter.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bannière promo */}
      <View style={styles.promoBanner}>
        <Text style={styles.promoBannerText}><Text style={styles.promoBannerLogo}>Geev+</Text> à seulement 1,99€/mois ! <Text style={{ fontSize: 16 }}>⚡</Text></Text>
      </View>
    </>
  );

  const renderProduct = ({ item }: { item: typeof PRODUCTS[0] }) => (
    <View style={styles.productCard}>
      <Image source={{ uri: item.image }} style={styles.productImage} resizeMode="cover" />
      <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
      <View style={styles.productInfoRow}>
        <Ionicons name="time-outline" size={15} color="#888" style={{ marginRight: 4 }} />
        <Text style={styles.productInfo}>{item.time}</Text>
        <Ionicons name="location-outline" size={15} color="#888" style={{ marginLeft: 12, marginRight: 4 }} />
        <Text style={styles.productInfo}>{item.distance}</Text>
      </View>
    </View>
  );

  const renderHorizontalBanner = () => (
    <View style={styles.horizontalBanner}>
      <Image source={{ uri: HORIZONTAL_BANNER.image }} style={styles.horizontalBannerImage} resizeMode="cover" />
      <View style={styles.horizontalBannerOverlay} />
      <View style={styles.horizontalBannerTextContainer}>
        <Text style={styles.horizontalBannerTitle}>{HORIZONTAL_BANNER.title}</Text>
        <Text style={styles.horizontalBannerSubtitle}>{HORIZONTAL_BANNER.subtitle}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={PRODUCTS}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderHorizontalBanner}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
    paddingBottom: 32,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    marginBottom: 2,
  },
  headerLocation: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLocationText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222',
    marginRight: 4,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bananaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fffbe6',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 8,
  },
  bananaCount: {
    color: '#F9C846',
    fontWeight: 'bold',
    marginLeft: 4,
    fontSize: 15,
  },
  headerIconBtn: {
    marginLeft: 2,
    padding: 4,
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
  tabIcon: {
    marginBottom: 2,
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
  filtersRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8,
    marginBottom: 10,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F6F6',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginRight: 10,
  },
  filterChipActive: {
    borderColor: '#F9C846',
    backgroundColor: '#fffbe6',
  },
  filterLabel: {
    fontSize: 15,
    color: '#888',
    fontWeight: '500',
    marginLeft: 6,
  },
  filterLabelActive: {
    color: '#F9C846',
    fontWeight: 'bold',
  },
  promoBanner: {
    backgroundColor: '#FFF7D6',
    borderRadius: 10,
    marginHorizontal: 16,
    marginBottom: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  promoBannerText: {
    color: '#222',
    fontSize: 15,
    fontWeight: '500',
  },
  promoBannerLogo: {
    color: '#222',
    fontWeight: 'bold',
    fontFamily: 'SpaceMono-Regular',
    fontSize: 15,
  },
  productRow: {
    justifyContent: 'space-between',
    marginHorizontal: 12,
    marginBottom: 16,
  },
  productCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: (width - 40) / 2,
    marginBottom: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F3F3F3',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  productImage: {
    width: '100%',
    height: 110,
    backgroundColor: '#eee',
  },
  productTitle: {
    fontSize: 15,
    color: '#222',
    fontWeight: '500',
    padding: 10,
    paddingBottom: 4,
  },
  productInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  productInfo: {
    fontSize: 13,
    color: '#888',
    fontWeight: '500',
  },
  horizontalBanner: {
    width: width - 32,
    height: 120,
    borderRadius: 16,
    overflow: 'hidden',
    alignSelf: 'center',
    marginTop: 18,
    marginBottom: 12,
    position: 'relative',
    backgroundColor: '#eee',
  },
  horizontalBannerImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  horizontalBannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.08)',
  },
  horizontalBannerTextContainer: {
    position: 'absolute',
    left: 20,
    top: 28,
  },
  horizontalBannerTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
    backgroundColor: '#2B3A2B',
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 6,
  },
  horizontalBannerSubtitle: {
    color: '#fff',
    fontSize: 15,
    backgroundColor: '#1B4D3E',
    paddingHorizontal: 8,
    borderRadius: 6,
  },
});
