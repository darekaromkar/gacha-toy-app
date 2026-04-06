import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';

type Props = {
  opacity: Animated.Value;
  ringScale: Animated.Value;
  glowOuterColor: string;
  glowInnerColor: string;
  ringColor: string;
  centerSparkle: string;
  centerSparkleColor: string;
};

export default function GlowBurst({
  opacity,
  ringScale,
  glowOuterColor,
  glowInnerColor,
  ringColor,
  centerSparkle,
  centerSparkleColor,
}: Props) {
  return (
    <View style={styles.wrap}>
      <Animated.View
        style={[styles.glowCircle, { opacity, backgroundColor: glowOuterColor }]}
      />
      <Animated.View
        style={[
          styles.glowCircle,
          styles.glowCircleSmall,
          {
            opacity,
            backgroundColor: glowInnerColor,
            transform: [{ scale: ringScale }],
          },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          styles.ringLarge,
          { opacity, borderColor: ringColor, transform: [{ scale: ringScale }] },
        ]}
      />
      <Animated.View
        style={[
          styles.ring,
          styles.ringSmall,
          { opacity, borderColor: ringColor, transform: [{ scale: ringScale }] },
        ]}
      />
      <Animated.Text
        style={[
          styles.centerSparkle,
          {
            opacity,
            color: centerSparkleColor,
            transform: [{ scale: ringScale }],
          },
        ]}
      >
        {centerSparkle}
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
  },
  glowCircleSmall: {
    width: 170,
    height: 170,
    borderRadius: 85,
  },
  ring: {
    position: 'absolute',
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
  },
});
