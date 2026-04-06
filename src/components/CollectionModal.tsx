import React from 'react';
import {
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Item } from '../types/item';

type Props = {
  visible: boolean;
  items: Item[];
  countMap: Record<string, number>;
  selectedItemId: string | null;
  onSelectItem: (id: string) => void;
  onClose: () => void;
};

export default function CollectionModal({
  visible,
  items,
  countMap,
  selectedItemId,
  onSelectItem,
  onClose,
}: Props) {
  const uniqueFound = Object.keys(countMap).length;
  const progressPercent = (uniqueFound / items.length) * 100;
  const selectedItem =
    items.find((item) => item.id === selectedItemId && countMap[item.id] > 0) ||
    null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <View style={styles.headerCopy}>
            <Text style={styles.title}>Toy Bag</Text>
            <Text style={styles.subtitle}>
              {uniqueFound + ' / ' + items.length} friends found
            </Text>
            <View style={styles.progressTrack}>
              <View
                style={[styles.progressFill, { width: `${progressPercent}%` }]}
              />
            </View>
          </View>

          <Pressable style={styles.doneButton} onPress={onClose}>
            <Text style={styles.doneText}>Back</Text>
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>✨</Text>
              <Text style={styles.statValue}>{uniqueFound}</Text>
              <Text style={styles.statLabel}>Found</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>❔</Text>
              <Text style={styles.statValue}>{items.length - uniqueFound}</Text>
              <Text style={styles.statLabel}>Mystery</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statEmoji}>🫧</Text>
              <Text style={styles.statValue}>
                {Object.values(countMap).reduce((sum, count) => sum + count, 0)}
              </Text>
              <Text style={styles.statLabel}>Plays</Text>
            </View>
          </View>

          {selectedItem ? (
            <View
              style={[
                styles.previewCard,
                { backgroundColor: selectedItem.bgColor },
              ]}
            >
              <Text style={styles.previewEmoji}>{selectedItem.emoji}</Text>
              <Text style={styles.previewName}>{selectedItem.name}</Text>
              <Text style={styles.previewCount}>
                Found {countMap[selectedItem.id]} time
                {countMap[selectedItem.id] > 1 ? 's' : ''}
              </Text>
            </View>
          ) : (
            <View style={styles.emptyPreview}>
              <Text style={styles.emptyPreviewEmoji}>🧸</Text>
              <Text style={styles.emptyPreviewText}>Tap a toy to peek</Text>
            </View>
          )}

          <View style={styles.grid}>
            {items.map((item) => {
              const foundCount = countMap[item.id] || 0;
              const found = foundCount > 0;

              return (
                <Pressable
                  key={item.id}
                  style={({ pressed }) => [
                    styles.gridItem,
                    { backgroundColor: found ? item.bgColor : '#F1EDF0' },
                    selectedItemId === item.id && found && styles.gridItemSelected,
                    pressed && found && styles.gridItemPressed,
                  ]}
                  onPress={() => found && onSelectItem(item.id)}
                >
                  <Text style={styles.gridEmoji}>{found ? item.emoji : '❔'}</Text>
                  <Text style={styles.gridName}>
                    {found ? item.name : 'Mystery'}
                  </Text>
                  <Text style={styles.gridCount}>
                    {found ? `x${foundCount}` : 'Not found yet'}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9FB',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 14,
  },
  headerCopy: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1C1719',
  },
  subtitle: {
    fontSize: 17,
    color: '#6D6067',
    marginTop: 4,
    fontWeight: '700',
  },
  progressTrack: {
    height: 12,
    borderRadius: 999,
    backgroundColor: '#F0DDE5',
    marginTop: 12,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#F48FB1',
  },
  doneButton: {
    backgroundColor: '#F48FB1',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 18,
  },
  doneText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 36,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  statCard: {
    width: '31.5%',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 10,
    backgroundColor: '#F8EEF3',
    alignItems: 'center',
  },
  statEmoji: {
    fontSize: 22,
    marginBottom: 6,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    color: '#1D171A',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#77656D',
    marginTop: 6,
  },
  previewCard: {
    borderRadius: 24,
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 16,
    marginBottom: 18,
    minHeight: 168,
    justifyContent: 'center',
  },
  emptyPreview: {
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    paddingHorizontal: 16,
    marginBottom: 18,
    backgroundColor: '#F2ECEF',
    minHeight: 168,
  },
  emptyPreviewEmoji: {
    fontSize: 42,
    marginBottom: 10,
  },
  emptyPreviewText: {
    fontSize: 16,
    color: '#7A6E74',
    fontWeight: '700',
  },
  previewEmoji: {
    fontSize: 58,
    marginBottom: 8,
  },
  previewName: {
    fontSize: 24,
    fontWeight: '900',
    color: '#1C1719',
    textAlign: 'center',
  },
  previewCount: {
    fontSize: 16,
    color: '#6D6067',
    marginTop: 6,
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '31.5%',
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    marginBottom: 12,
    minHeight: 150,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  gridItemSelected: {
    borderWidth: 3,
    borderColor: '#F48FB1',
    transform: [{ translateY: -2 }],
  },
  gridItemPressed: {
    opacity: 0.86,
  },
  gridEmoji: {
    fontSize: 34,
    marginBottom: 10,
  },
  gridName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#241E21',
    textAlign: 'center',
  },
  gridCount: {
    fontSize: 12,
    color: '#6E6168',
    textAlign: 'center',
    marginTop: 8,
    fontWeight: '600',
  },
});
