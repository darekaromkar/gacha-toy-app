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
import PhaseGuide from '../components/PhaseGuide';
import { useCapsuleAnimation } from '../hooks/useCapsuleAnimation';

type Props = {
  colors: [string, string];
  onOpen: () => void;
};

export default function CapsuleScene({ colors, onOpen }: Props) {
  const {
    dropY,
    scale,
    floatY,
    rotation,
    shadowScale,
    promptOpacity,
    focusScale,
    focusOpacity,
    cueY,
    cueScale,
  } = useCapsuleAnimation();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.orbLarge} />
        <View style={styles.orbMedium} />
        <View style={styles.orbSmall} />

        <PhaseGuide activePhase="capsule" />

        <View style={styles.copyWrap}>
          <Text style={styles.ribbon}>Pop!</Text>
          <Animated.Text style={[styles.prompt, { opacity: promptOpacity }]}>
            Tap the ball
          </Animated.Text>
        </View>

        <View style={styles.stage}>
          <Animated.View
            style={[
              styles.focusHalo,
              {
                opacity: focusOpacity,
                transform: [{ scale: focusScale }],
              },
            ]}
          />

          <View style={styles.stageCard}>
            <Text style={[styles.miniSparkle, styles.miniSparkleLeft]}>⭐</Text>
            <Text style={[styles.miniSparkle, styles.miniSparkleRight]}>💖</Text>

            <Animated.View
              style={[
                styles.cueBubble,
                {
                  opacity: promptOpacity,
                  transform: [{ translateY: cueY }, { scale: cueScale }],
                },
              ]}
            >
              <Text style={styles.cueEmoji}>👇</Text>
              <Text style={styles.cueEmoji}>✨</Text>
            </Animated.View>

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
              <Pressable
                style={({ pressed }) => [
                  styles.capsuleButton,
                  pressed && styles.capsulePressed,
                ]}
                onPress={onOpen}
                accessibilityRole="button"
                accessibilityLabel="Open the capsule"
              >
                <CapsuleShell colors={colors} />
              </Pressable>
            </Animated.View>
          </View>
        </View>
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  orbLarge: {
    position: 'absolute',
    top: 110,
    alignSelf: 'center',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#FFE7F1',
  },
  orbMedium: {
    position: 'absolute',
    bottom: 170,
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
  copyWrap: {
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 10,
  },
  ribbon: {
    backgroundColor: '#FF7EA6',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.6,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },
  prompt: {
    fontSize: 32,
    color: '#221A21',
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 14,
  },
  stage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focusHalo: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#FFDFA2',
  },
  stageCard: {
    width: '100%',
    maxWidth: 360,
    minHeight: 420,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.34)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  miniSparkle: {
    position: 'absolute',
    fontSize: 28,
  },
  miniSparkleLeft: {
    top: 68,
    left: 38,
    transform: [{ rotate: '-12deg' }],
  },
  miniSparkleRight: {
    top: 84,
    right: 48,
    transform: [{ rotate: '12deg' }],
  },
  cueBubble: {
    position: 'absolute',
    bottom: 42,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: '#FFD8E5',
  },
  cueEmoji: {
    fontSize: 22,
  },
  shadow: {
    position: 'absolute',
    bottom: 110,
    width: 166,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(104, 73, 85, 0.16)',
  },
  capsuleButton: {
    padding: 10,
  },
  capsulePressed: {
    transform: [{ scale: 0.96 }],
  },
});
