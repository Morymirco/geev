import CreationBottomSheet from '@/components/ui/CreationBottomSheet';
import React, { useEffect, useState } from 'react';
import { Alert } from 'react-native';

export default function CreateScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
  }, []);

  const handleSelect = (type: 'objets' | 'nourriture') => {
    setVisible(false);
    Alert.alert(
      'Création',
      type === 'objets' ? 'Créer un don d’objet' : 'Créer un don de nourriture'
    );
    // Ici tu peux naviguer vers la page de création correspondante
  };

  return (
    <CreationBottomSheet
      visible={visible}
      onClose={() => setVisible(false)}
      onSelect={handleSelect}
    />
  );
} 