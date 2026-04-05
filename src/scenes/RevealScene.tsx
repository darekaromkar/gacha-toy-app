import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  Vibration,
  View,
} from 'react-native';
import GlowBurst from '../components/GlowBurst';
import SparkleField from '../components/SparkleField';
import { useRevealAnimation } from '../hooks/useRevealAnimation';
import type { Item } from '../types/item';

type Props = {
  item: Item;
  isNewUnlock: boolean;
  onContinue: () => void;
};

const TAP_GOAL = 3;

const ORBIT_TOYS = [
  { top: 20, left: -18, icon: '⭐', backgroundColor: '#FFF3A8' },
  { top: 54, right: -20, icon: '💖', backgroundColor: '#FFD3E8' },
  { bottom: 52, left: -20, icon: '🌈', backgroundColor: '#DFF3FF' },
  { bottom: 18, right: -16, icon: '✨', backgroundColor: '#FFE4B5' },
] as const;

export default function RevealScene({
  item,
  isNewUnlock,
  onContinue,
}: Props) {
  const {
    scale,
    glowOpacity,
    sparkleOpacity,
    floatY,
    ringScale,
    promptOpacity,
    rotate,
    spinRotate,
    emojiScale,
  } = useRevealAnimation();

  const [tapCount, setTapCount] = useState(0);
  const [isCollecting, setIsCollecting] = useState(false);

  const popScale = useRef(new Animated.Value(1)).current;
  const charmScale = useRef(new Animated.Value(1)).current;
  const exitY = useRef(new Animated.Value(0)).current;
  const exitScale = useRef(new Animated.Value(1)).current;
  const exitOpacity = useRef(new Animated.Value(1)).current;
  const bagScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Vibration.vibrate(isNewUnlock ? [0, 60, 40, 100] : 24);
  }, [isNewUnlock]);

  useEffect(() => {
    setTapCount(0);
    setIsCollecting(false);
    popScale.setValue(1);
    charmScale.setValue(1);
    exitY.setValue(0);
    exitScale.setValue(1);
    exitOpacity.setValue(1);
    bagScale.setValue(1);
  }, [bagScale, charmScale, exitOpacity, exitScale, exitY, item.id, popScale]);

  const helperText = useMemo(() => {
    if (isCollecting) {
      return 'Putting your toy in the bag...';
    }

    if (tapCount === 0) {
      return 'Tap the toy 3 times';
    }

    if (tapCount === 1) {
      return 'Tap again!';
    }

    return 'One more tap!';
  }, [isCollecting, tapCount]);

  const handleToyTap = () => {
    if (isCollecting) return;

    const nextTapCount = tapCount + 1;
    setTapCount(nextTapCount);

    if (nextTapCount < TAP_GOAL) {
      Vibration.vibrate(18);

      Animated.parallel([
        Animated.sequence([
          Animated.timing(popScale, {
            toValue: 1.1,
            duration: 170,
            useNativeDriver: true,
          }),
          Animated.spring(popScale, {
            toValue: 1,
            friction: 6,
            tension: 100,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(charmScale, {
            toValue: 1.18,
            duration: 170,
            useNativeDriver: true,
          }),
          Animated.timing(charmScale, {
            toValue: 1,
            duration: 280,
            useNativeDriver: true,
          }),
        ]),
      ]).start();

      return;
    }

    setIsCollecting(true);
    Vibration.vibrate([0, 40, 35, 70]);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(popScale, {
          toValue: 1.16,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(charmScale, {
          toValue: 1.3,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(bagScale, {
            toValue: 1.12,
            duration: 180,
            useNativeDriver: true,
          }),
          Animated.timing(bagScale, {
            toValue: 1,
            duration: 220,
            useNativeDriver: true,
          }),
        ]),
      ]),
      Animated.parallel([
        Animated.timing(exitY, {
          toValue: 250,
          duration: 760,
          useNativeDriver: true,
        }),
        Animated.timing(exitScale, {
          toValue: 0.28,
          duration: 760,
          useNativeDriver: true,
        }),
        Animated.timing(exitOpacity, {
          toValue: 0,
          duration: 680,
          useNativeDriver: true,
        }),
      ]),
    ]).start(({ finished }) => {
      if (finished) {
        onContinue();
      }
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.backgroundOrbPink} />
        <View style={styles.backgroundOrbBlue} />
        <View style={styles.backgroundOrbYellow} />

        <SparkleField opacity={sparkleOpacity} floatY={floatY} />
        <GlowBurst opacity={glowOpacity} ringScale={ringScale} />

        <View style={styles.copyWrap}>
          <Text style={styles.title}>
            {isNewUnlock ? 'New toy!' : 'Toy found!'}
          </Text>
          <Animated.Text style={[styles.helperText, { opacity: promptOpacity }]}>
            {helperText}
          </Animated.Text>
        </View>

        <View style={styles.progressDots}>
          {Array.from({ length: TAP_GOAL }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index < tapCount && styles.progressDotFilled,
              ]}
            />
          ))}
        </View>

        <Animated.View
          style={[
            styles.cardOuter,
            {
              opacity: exitOpacity,
              transform: [{ translateY: exitY }, { scale: exitScale }],
            },
          ]}
        >
          {ORBIT_TOYS.map((orbit, index) => (
            <Animated.View
              key={index}
              style={[
                styles.orbitBubble,
                orbit,
                { transform: [{ scale: charmScale }] },
              ]}
            >
              <Text style={styles.orbitIcon}>{orbit.icon}</Text>
            </Animated.View>
          ))}

          <Pressable
            style={({ pressed }) => [pressed && styles.toyPressed]}
            onPress={handleToyTap}
          >
            <Animated.View style={{ transform: [{ rotate: spinRotate }] }}>
              <Animated.View
                style={[
                  styles.itemWrap,
                  {
                    backgroundColor: item.bgColor,
                    transform: [
                      { translateY: floatY },
                      { rotate },
                      { scale },
                      { scale: popScale },
                    ],
                  },
                ]}
              >
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>
                    {isNewUnlock ? 'SHINY NEW' : 'PLAY AGAIN'}
                  </Text>
                </View>

                <View style={styles.faceWrap}>
                  <View style={styles.faceDot} />
                  <View style={styles.faceDot} />
                </View>

                <Animated.Text
                  style={[
                    styles.itemEmoji,
                    { transform: [{ scale: emojiScale }] },
                  ]}
                >
                  {item.emoji}
                </Animated.Text>
                <Text style={styles.itemName}>{item.name}</Text>
              </Animated.View>
            </Animated.View>
          </Pressable>
        </Animated.View>

        <Animated.View
          style={[styles.bagPill, { transform: [{ scale: bagScale }] }]}
        >
          <Text style={styles.bagEmoji}>👜</Text>
          <Text style={styles.bagText}>Bag</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF7E9',
  },
  container: {
    flex: 1,
    backgroundColor: '#FFF7E9',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  backgroundOrbPink: {
    position: 'absolute',
    top: 70,
    left: -24,
    width: 190,
    height: 190,
    borderRadius: 95,
    backgroundColor: '#FFE5EF',
  },
  backgroundOrbBlue: {
    position: 'absolute',
    right: -28,
    top: 220,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#DEF4FF',
  },
  backgroundOrbYellow: {
    position: 'absolute',
    bottom: 150,
    left: -18,
    width: 138,
    height: 138,
    borderRadius: 69,
    backgroundColor: '#FFF1A8',
  },
  copyWrap: {
    position: 'absolute',
    top: 94,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: '900',
    color: '#22141A',
    textAlign: 'center',
  },
  helperText: {
    fontSize: 18,
    lineHeight: 24,
    color: '#6C5963',
    textAlign: 'center',
    marginTop: 10,
    fontWeight: '700',
  },
  progressDots: {
    position: 'absolute',
    top: 188,
    flexDirection: 'row',
    gap: 10,
  },
  progressDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#F7DDE6',
    borderWidth: 2,
    borderColor: '#FFD6E4',
  },
  progressDotFilled: {
    backgroundColor: '#FF87B7',
    borderColor: '#FF87B7',
  },
  cardOuter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitBubble: {
    position: 'absolute',
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.7)',
  },
  orbitIcon: {
    fontSize: 24,
  },
  toyPressed: {
    transform: [{ scale: 0.98 }],
  },
  itemWrap: {
    minWidth: 292,
    minHeight: 324,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingTop: 64,
    paddingBottom: 38,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.62)',
    shadowColor: '#C0836E',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
  },
  badge: {
    position: 'absolute',
    top: 18,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.82)',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
    color: '#674551',
  },
  faceWrap: {
    position: 'absolute',
    top: 74,
    flexDirection: 'row',
    gap: 18,
  },
  faceDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(80,58,67,0.2)',
  },
  itemEmoji: {
    fontSize: 132,
    marginBottom: 16,
  },
  itemName: {
    fontSize: 34,
    fontWeight: '900',
    color: '#1E1519',
    textAlign: 'center',
  },
  bagPill: {
    position: 'absolute',
    bottom: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.88)',
    borderRadius: 999,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 2,
    borderColor: '#FFE2EA',
  },
  bagEmoji: {
    fontSize: 22,
  },
  bagText: {
    fontSize: 18,
    fontWeight: '800',
    color: '#7A646E',
  },
});
