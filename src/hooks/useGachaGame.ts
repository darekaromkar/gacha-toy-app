import { useMemo, useState } from 'react';
import { Vibration } from 'react-native';
import { CAPSULE_COLORS, ITEMS } from '../data/items';
import type { Item } from '../types/item';

type Phase = 'idle' | 'capsule' | 'reveal';

export function useGachaGame() {
  const [phase, setPhase] = useState<Phase>('idle');
  const [currentItem, setCurrentItem] = useState<Item | null>(null);
  const [capsuleColors, setCapsuleColors] = useState<[string, string]>(
    CAPSULE_COLORS[0]
  );
  const [collection, setCollection] = useState<string[]>([]);
  const [showCollection, setShowCollection] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [isNewUnlock, setIsNewUnlock] = useState(false);

  const countMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const id of collection) {
      map[id] = (map[id] || 0) + 1;
    }
    return map;
  }, [collection]);

  const uniqueFound = Object.keys(countMap).length;

  const startSpin = () => {
    if (phase !== 'idle') return;

    Vibration.vibrate(12);

    const pickedItem = ITEMS[Math.floor(Math.random() * ITEMS.length)];
    const pickedCapsule =
      CAPSULE_COLORS[Math.floor(Math.random() * CAPSULE_COLORS.length)];

    setCurrentItem(pickedItem);
    setCapsuleColors(pickedCapsule);
    setPhase('capsule');
  };

  const openCapsule = () => {
    if (phase !== 'capsule' || !currentItem) return;

    const unlockedForFirstTime = (countMap[currentItem.id] || 0) === 0;

    Vibration.vibrate(unlockedForFirstTime ? [0, 45, 35, 90] : 24);

    setIsNewUnlock(unlockedForFirstTime);
    setCollection((prev) => [...prev, currentItem.id]);
    setSelectedItemId(currentItem.id);
    setPhase('reveal');
  };

  const closeReveal = () => {
    Vibration.vibrate(10);
    setPhase('idle');
    setCurrentItem(null);
    setIsNewUnlock(false);
  };

  return {
    phase,
    currentItem,
    capsuleColors,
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
  };
}
