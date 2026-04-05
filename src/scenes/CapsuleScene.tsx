import React from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import CapsuleShell from '../components/CapsuleShell';
import { useCapsuleAnimation } from '../hooks/useCapsuleAnimation';

type Props = {
  colors: [string, string];
  onOpen: () => void;
};

export default function CapsuleScene({ colors, onOpen }: Props) {
  const { dropY, scale, floatY, rotation, shadowScale, promptOpacity } =
    useCapsuleAnimation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.orbLarge} />
        <View style={styles.orbMedium} />
        <View style={styles.orbSmall} />
        <Text style={styles.ribbon}>Capsule ready</Text>
        <Animated.Text style={[styles.caption, { opacity: promptOpacity }]}>
          The toy ball popped out
        </Animated.Text>
        <Animated.Text style={[styles.prompt, { opacity: promptOpacity }]}>
          Tap the capsule to open the surprise
        </Animated.Text>
        <Text style={[styles.miniSparkle, styles.miniSparkleLeft]}>⭐</Text>
        <Text style={[styles.miniSparkle, styles.miniSparkleRight]}>💖</Text>
        <Animated.View
          style={[styles.shadow, { transform: [{ scaleX: shadowScale }] }]}
        />
        <Animated.View
          style={{
            transform: [
              { translateY: dropY },
              { translateY: floatY },
              { rotate: rotation },
              { scale },
            ],
          }}
        >
          <Pressable style={({ pressed }) => pressed && styles.capsulePressed} onPress={onOpen}>
            <CapsuleShell colors={colors} />
          </Pressable>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF6E8',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF6E8',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  orbLarge: {
    position: 'absolute',
    top: 86,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#FFE7F1',
  },
  orbMedium: {
    position: 'absolute',
    bottom: 162,
    left: 20,
    width: 124,
    height: 124,
    borderRadius: 62,
    backgroundColor: '#DFF5FF',
  },
  orbSmall: {
    position: 'absolute',
    bottom: 150,
    right: 24,
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: '#FFF5BF',
  },
  ribbon: {
    position: 'absolute',
    top: 92,
    backgroundColor: '#FF7EA6',
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
  },
  caption: {
    position: 'absolute',
    top: 144,
    fontSize: 16,
    color: '#8C7983',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  prompt: {
    position: 'absolute',
    top: 170,
    fontSize: 28,
    color: '#221A21',
    fontWeight: '900',
    textAlign: 'center',
    paddingHorizontal: 34,
  },
  miniSparkle: {
    position: 'absolute',
    fontSize: 30,
  },
  miniSparkleLeft: {
    top: 214,
    left: 38,
    transform: [{ rotate: '-12deg' }],
  },
  miniSparkleRight: {
    top: 226,
    right: 48,
    transform: [{ rotate: '12deg' }],
  },
  shadow: {
    position: 'absolute',
    bottom: 226,
    width: 166,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(104, 73, 85, 0.16)',
  },
  capsulePressed: {
    transform: [{ scale: 0.96 }],
  },
});
