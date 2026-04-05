import React from 'react';
import { Animated, StyleSheet, Text } from 'react-native';

type Props = {
  opacity: Animated.Value;
  floatY: Animated.Value;
};

const SPARKLES = [
  { top: '13%', left: '14%', fontSize: 28, icon: '⭐', color: '#FFCF44' },
  { top: '18%', right: '16%', fontSize: 20, icon: '💖', color: '#FF7DBB' },
  { top: '30%', left: '8%', fontSize: 18, icon: '✨', color: '#F6B93B' },
  { top: '26%', right: '11%', fontSize: 26, icon: '🎈', color: '#FF8F78' },
  { bottom: '27%', left: '12%', fontSize: 20, icon: '🌈', color: '#70B7FF' },
  { bottom: '20%', right: '16%', fontSize: 24, icon: '🫧', color: '#7FE1FF' },
  { bottom: '12%', left: '28%', fontSize: 16, icon: '✨', color: '#F6B93B' },
  { bottom: '14%', right: '28%', fontSize: 18, icon: '⭐', color: '#FFD857' },
] as const;

export default function SparkleField({ opacity, floatY }: Props) {
  return (
    <Animated.View
      style={[
        styles.sparkleLayer,
        { opacity, transform: [{ translateY: floatY }] },
      ]}
    >
      {SPARKLES.map((sparkle, index) => (
        <Text
          key={index}
          style={[styles.sparkle, sparkle, { color: sparkle.color }]}
        >
          {sparkle.icon}
        </Text>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sparkleLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  sparkle: {
    position: 'absolute',
  },
});
