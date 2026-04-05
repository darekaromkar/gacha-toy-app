import React from 'react';
import { StyleSheet, View } from 'react-native';

type Props = {
  colors: [string, string];
};

export default function CapsuleShell({ colors }: Props) {
  return (
    <View style={styles.capsule}>
      <View style={styles.outerGlow} />
      <View style={[styles.topHalf, { backgroundColor: colors[0] }]} />
      <View style={[styles.bottomHalf, { backgroundColor: colors[1] }]} />
      <View style={styles.innerRim} />
      <View style={styles.middleLine} />
      <View style={styles.shadowBubble} />
      <View style={styles.highlightLarge} />
      <View style={styles.core} />
      <View style={styles.bottomReflection} />
      <View style={styles.sideShine} />
    </View>
  );
}

const styles = StyleSheet.create({
  capsule: {
    width: 184,
    height: 184,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  outerGlow: {
    position: 'absolute',
    width: 196,
    height: 196,
    borderRadius: 98,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  shadowBubble: {
    position: 'absolute',
    top: 24,
    left: 30,
    width: 52,
    height: 22,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.34)',
  },
  topHalf: {
    position: 'absolute',
    top: 0,
    width: 184,
    height: 92,
    borderTopLeftRadius: 92,
    borderTopRightRadius: 92,
  },
  bottomHalf: {
    position: 'absolute',
    bottom: 0,
    width: 184,
    height: 92,
    borderBottomLeftRadius: 92,
    borderBottomRightRadius: 92,
  },
  innerRim: {
    position: 'absolute',
    width: 176,
    height: 176,
    borderRadius: 88,
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.34)',
  },
  middleLine: {
    width: 188,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FFFFFF',
  },
  highlightLarge: {
    position: 'absolute',
    top: 34,
    right: 34,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.62)',
  },
  core: {
    position: 'absolute',
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  bottomReflection: {
    position: 'absolute',
    bottom: 24,
    right: 34,
    width: 58,
    height: 18,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  sideShine: {
    position: 'absolute',
    top: 48,
    left: 20,
    width: 18,
    height: 82,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
});
