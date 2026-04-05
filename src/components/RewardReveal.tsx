import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { Item } from '../types/item';

type Props = {
  item: Item;
  onContinue: () => void;
};

const SPARKLES = [
  { top: '14%', left: '18%', fontSize: 24 },
  { top: '18%', right: '20%', fontSize: 18 },
  { top: '28%', left: '10%', fontSize: 16 },
  { top: '28%', right: '12%', fontSize: 24 },
  { bottom: '24%', left: '16%', fontSize: 18 },
  { bottom: '20%', right: '18%', fontSize: 22 },
  { bottom: '12%', left: '30%', fontSize: 14 },
  { bottom: '14%', right: '30%', fontSize: 16 },
] as const;

export default function RewardReveal({ item, onContinue }: Props) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const glow = useRef(new Animated.Value(0.4)).current;
  const sparkleOpacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 90,
        useNativeDriver: true,
      }),
      Animated.loop(
        Animated.sequence([
          Animated.timing(glow, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(glow, {
            toValue: 0.4,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ),
      Animated.loop(
        Animated.sequence([
          Animated.timing(sparkleOpacity, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(sparkleOpacity, {
            toValue: 0.35,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ),
    ]).start();
  }, [glow, scale, sparkleOpacity]);

  return (
    <Pressable style={styles.pressable} onPress={onContinue}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <Animated.View style={[styles.sparkleLayer, { opacity: sparkleOpacity }]}>
            {SPARKLES.map((sparkle, index) => (
              <Text key={index} style={[styles.sparkle, sparkle]}>
                ✨
              </Text>
            ))}
          </Animated.View>

          <Animated.View style={[styles.glowCircle, { opacity: glow }]} />

          <Animated.View
            style={[
              styles.itemWrap,
              { backgroundColor: item.bgColor, transform: [{ scale }] },
            ]}
          >
            <Text style={styles.itemEmoji}>{item.emoji}</Text>
            <Text style={styles.itemName}>{item.name}</Text>
          </Animated.View>
        </View>
      </SafeAreaView>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
    backgroundColor: '#FFF7FB',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF7FB',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF7FB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkleLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  sparkle: {
    position: 'absolute',
    color: '#F6B93B',
  },
  glowCircle: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#FFF0B8',
    opacity: 0.6,
  },
  itemWrap: {
    minWidth: 240,
    minHeight: 240,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  itemEmoji: {
    fontSize: 86,
    marginBottom: 12,
  },
  itemName: {
    fontSize: 30,
    fontWeight: '900',
    color: '#181317',
    textAlign: 'center',
  },
});