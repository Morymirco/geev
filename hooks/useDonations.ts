import { Donation } from '@/components/ui/DonationCard';
import { useCallback, useEffect, useState } from 'react';

// Données mockées pour le développement
const mockDonations: Donation[] = [
  {
    id: '1',
    title: 'Vêtements pour enfants - Taille 3-6 ans',
    description: 'Lot de vêtements en bon état pour enfants, parfait pour l\'hiver. Pulls, pantalons et vestes.',
    images: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
    ],
    category: 'Vêtements',
    condition: 'good',
    location: 'Paris 11e',
    distance: 2.3,
    createdAt: '2024-01-15T10:30:00Z',
    donor: {
      id: 'user1',
      name: 'Marie L.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      rating: 4.8,
    },
  },
  {
    id: '2',
    title: 'Livres de cuisine et recettes',
    description: 'Collection de livres de cuisine avec des recettes traditionnelles françaises et internationales.',
    images: [
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=300&fit=crop',
    ],
    category: 'Livres',
    condition: 'like-new',
    location: 'Lyon',
    distance: 5.1,
    createdAt: '2024-01-14T15:45:00Z',
    donor: {
      id: 'user2',
      name: 'Pierre D.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      rating: 4.9,
    },
  },
  {
    id: '3',
    title: 'Jouets éducatifs en bois',
    description: 'Jouets en bois de qualité pour enfants de 2 à 6 ans. Puzzles, cubes et jeux de construction.',
    images: [
      'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&h=300&fit=crop',
    ],
    category: 'Jouets',
    condition: 'new',
    location: 'Marseille',
    distance: 8.7,
    createdAt: '2024-01-13T09:20:00Z',
    donor: {
      id: 'user3',
      name: 'Sophie M.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      rating: 4.7,
    },
  },
  {
    id: '4',
    title: 'Meubles de bureau - Bureau et chaise',
    description: 'Bureau en bois massif avec tiroirs et chaise de bureau ergonomique. Parfait pour télétravail.',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=300&fit=crop',
    ],
    category: 'Meubles',
    condition: 'good',
    location: 'Toulouse',
    distance: 12.4,
    createdAt: '2024-01-12T14:15:00Z',
    donor: {
      id: 'user4',
      name: 'Thomas R.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      rating: 4.6,
    },
  },
  {
    id: '5',
    title: 'Équipements de sport - Tennis',
    description: 'Raquettes de tennis, balles et accessoires. Matériel professionnel en excellent état.',
    images: [
      'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop',
    ],
    category: 'Sport',
    condition: 'like-new',
    location: 'Bordeaux',
    distance: 3.2,
    createdAt: '2024-01-11T11:30:00Z',
    donor: {
      id: 'user5',
      name: 'Julie B.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face',
      rating: 4.9,
    },
  },
];

export function useDonations() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Simuler le chargement des données
  const loadDonations = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simuler un délai réseau
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setDonations(mockDonations);
    } catch (err) {
      setError('Erreur lors du chargement des dons');
      console.error('Error loading donations:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadDonations();
    setRefreshing(false);
  }, [loadDonations]);

  // Charger les données au montage
  useEffect(() => {
    loadDonations();
  }, [loadDonations]);

  // Filtrer les dons par catégorie
  const filterDonationsByCategory = useCallback((category: string) => {
    if (!category) return donations;
    return donations.filter(donation => donation.category === category);
  }, [donations]);

  // Rechercher dans les dons
  const searchDonations = useCallback((query: string) => {
    if (!query.trim()) return donations;
    
    const lowercaseQuery = query.toLowerCase();
    return donations.filter(donation => 
      donation.title.toLowerCase().includes(lowercaseQuery) ||
      donation.description.toLowerCase().includes(lowercaseQuery) ||
      donation.category.toLowerCase().includes(lowercaseQuery)
    );
  }, [donations]);

  return {
    donations,
    loading,
    error,
    refreshing,
    onRefresh,
    filterDonationsByCategory,
    searchDonations,
    reload: loadDonations,
  };
} 