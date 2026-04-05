import React from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

type Props = {
  uniqueFound: number;
  totalItems: number;
  onSpin: () => void;
  onOpenBag: () => void;
};

export default function GachaMachine({
  uniqueFound,
  totalItems,
  onSpin,
  onOpenBag,
}: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.topBar}>
          <View>
            <Text style={styles.collectionLabel}>Collection</Text>
            <Text style={styles.collectionValue}>
              {uniqueFound}/{totalItems} found
            </Text>
          </View>

          <Pressable style={styles.bagButton} onPress={onOpenBag}>
            <Text style={styles.bagEmoji}>👜</Text>
          </Pressable>
        </View>

        <View style={styles.center}>
          <Text style={styles.title}>Gacha Toy Box</Text>
          <Text style={styles.subtitle}>Tap or spin to get a surprise!</Text>

          <View style={styles.machine}>
            <View style={styles.glass}>
              <Text style={styles.glassSparkle}>✨</Text>
            </View>

            <View style={styles.chute} />

            <Pressable style={styles.handle} onPress={onSpin}>
              <Text style={styles.handleText}>TURN</Text>
            </Pressable>
          </View>
        </View>

        <Pressable style={styles.playButton} onPress={onSpin}>
          <Text style={styles.playButtonText}>Tap the Gacha</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8EFF2',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8EFF2',
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collectionLabel: {
    fontSize: 14,
    color: '#7A6D74',
    fontWeight: '600',
  },
  collectionValue: {
    fontSize: 18,
    color: '#1F1720',
    fontWeight: '900',
    marginTop: 2,
  },
  bagButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bagEmoji: {
    fontSize: 26,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#151214',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#4A4045',
    marginTop: 8,
    marginBottom: 30,
    textAlign: 'center',
  },
  machine: {
    width: 250,
    height: 320,
    backgroundColor: '#F48FB1',
    borderRadius: 36,
    alignItems: 'center',
    paddingTop: 24,
  },
  glass: {
    width: 148,
    height: 148,
    borderRadius: 74,
    backgroundColor: '#FFF7FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  glassSparkle: {
    fontSize: 38,
  },
  chute: {
    width: 98,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D85D8D',
    marginBottom: 30,
  },
  handle: {
    width: 98,
    height: 98,
    borderRadius: 49,
    backgroundColor: '#FCE8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleText: {
    fontSize: 20,
    fontWeight: '900',
    color: '#D85D8D',
  },
  playButton: {
    backgroundColor: '#F48FB1',
    borderRadius: 22,
    paddingVertical: 18,
    alignItems: 'center',
  },
  playButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
});