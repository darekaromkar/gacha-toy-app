import React from 'react';
import { View, Vibration } from 'react-native';
import CollectionModal from '../components/CollectionModal';
import { ITEMS } from '../data/items';
import { useGachaGame } from '../hooks/useGachaGame';
import CapsuleScene from '../scenes/CapsuleScene';
import MachineScene from '../scenes/MachineScene';
import RevealScene from '../scenes/RevealScene';

export default function HomeScreen() {
  const {
    phase,
    currentItem,
    capsuleColors,
    revealVariant,
    countMap,
    uniqueFound,
    showCollection,
    selectedItemId,
    isNewUnlock,
    startSpin,
    openCapsule,
    closeReveal,
    setShowCollection,
    setSelectedItemId,
  } = useGachaGame();

  const handleOpenBag = () => {
    Vibration.vibrate(8);
    setShowCollection(true);
  };

  const handleCloseBag = () => {
    Vibration.vibrate(8);
    setShowCollection(false);
  };

  const handleSelectItem = (id: string) => {
    Vibration.vibrate(8);
    setSelectedItemId(id);
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F8EFF2' }}>
      {phase === 'idle' && (
        <MachineScene
          uniqueFound={uniqueFound}
          totalItems={ITEMS.length}
          onSpin={startSpin}
          onOpenBag={handleOpenBag}
        />
      )}

      {phase === 'capsule' && (
        <CapsuleScene colors={capsuleColors} onOpen={openCapsule} />
      )}

      {phase === 'reveal' && currentItem && (
        <RevealScene
          item={currentItem}
          variant={revealVariant}
          isNewUnlock={isNewUnlock}
          onContinue={closeReveal}
        />
      )}

      <CollectionModal
        visible={showCollection}
        items={ITEMS}
        countMap={countMap}
        selectedItemId={selectedItemId}
        onSelectItem={handleSelectItem}
        onClose={handleCloseBag}
      />
    </View>
  );
}
