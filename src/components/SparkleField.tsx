import React from 'react';
import { Animated, StyleSheet, Text } from 'react-native';
import type { SparkleSpec } from '../data/items';

type Props = {
  opacity: Animated.Value;
  floatY: Animated.Value;
  sparkles: SparkleSpec[];
};

export default function SparkleField({ opacity, floatY, sparkles }: Props) {
  return (
    <Animated.View
      style={[
        styles.sparkleLayer,
        { opacity, transform: [{ translateY: floatY }] },
      ]}
    >
      {sparkles.map(({ icon, color, ...sparkle }, index) => (
        <Text key={index} style={[styles.sparkle, sparkle, { color }]}>
          {icon}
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
