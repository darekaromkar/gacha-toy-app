import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';

type Props = {
  opacity: Animated.Value;
  ringScale: Animated.Value;
};

export default function GlowBurst({ opacity, ringScale }: Props) {
  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.glowCircle, { opacity }]} />
      <Animated.View
        style={[
          styles.glowCircle,
          styles.glowCircleSmall,
          { opacity, transform: [{ scale: ringScale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          styles.ringLarge,
          { opacity, transform: [{ scale: ringScale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          styles.ringSmall,
          { opacity, transform: [{ scale: ringScale }] },
        ]}
      />
      <Animated.Text
        style={[
          styles.centerSparkle,
          { opacity, transform: [{ scale: ringScale }] },
        ]}
      >
        ✨
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowCircle: {
    position: 'absolute',
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#FFF0B8',
    opacity: 0.6,
  },
  glowCircleSmall: {
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: '#FFF8DB',
  },
  ring: {
    position: 'absolute',
    borderColor: '#FFE18B',
    borderWidth: 2,
  },
  ringLarge: {
    width: 340,
    height: 340,
    borderRadius: 170,
  },
  ringSmall: {
    width: 250,
    height: 250,
    borderRadius: 125,
  },
  centerSparkle: {
    position: 'absolute',
    fontSize: 40,
    color: '#FFD857',
  },
});
