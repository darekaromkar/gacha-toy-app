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
import PhaseGuide from '../components/PhaseGuide';
import SparkleField from '../components/SparkleField';
import type { RevealVariant } from '../data/items';
import { useRevealAnimation } from '../hooks/useRevealAnimation';
import type { Item } from '../types/item';

type Props = {
  item: Item;
  variant: RevealVariant;
  isNewUnlock: boolean;
  onContinue: () => void;
};

export default function RevealScene({
  item,
  variant,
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
    focusScale,
    focusOpacity,
    cueY,
    cueScale,
  } = useRevealAnimation(isNewUnlock);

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
      return isNewUnlock ? 'Magic hug to the bag!' : 'Back to the bag!';
    }

    return isNewUnlock ? 'Tap your new toy!' : 'Tap your toy!';
  }, [isCollecting, isNewUnlock]);

  const handleToyTap = () => {
    if (isCollecting) return;

    setIsCollecting(true);
    Vibration.vibrate(isNewUnlock ? [0, 30, 30, 70] : 20);

    Animated.sequence([
      Animated.parallel([
        Animated.sequence([
          Animated.timing(popScale, {
            toValue: isNewUnlock ? 1.18 : 1.12,
            duration: 180,
            useNativeDriver: true,
          }),
          Animated.spring(popScale, {
            toValue: 1.02,
            friction: 6,
            tension: 100,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(charmScale, {
            toValue: isNewUnlock ? 1.34 : 1.18,
            duration: 180,
            useNativeDriver: true,
          }),
          Animated.timing(charmScale, {
            toValue: 1,
            duration: 260,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(bagScale, {
            toValue: isNewUnlock ? 1.2 : 1.12,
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
      Animated.delay(isNewUnlock ? 320 : 240),
      Animated.parallel([
        Animated.timing(exitY, {
          toValue: 250,
          duration: isNewUnlock ? 760 : 680,
          useNativeDriver: true,
        }),
        Animated.timing(exitScale, {
          toValue: 0.28,
          duration: isNewUnlock ? 760 : 680,
          useNativeDriver: true,
        }),
        Animated.timing(exitOpacity, {
          toValue: 0,
          duration: isNewUnlock ? 660 : 560,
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
        <View
          style={[
            styles.backgroundOrb,
            styles.backgroundOrbPink,
            { backgroundColor: variant.backgroundOrbs[0] },
          ]}
        />
        <View
          style={[
            styles.backgroundOrb,
            styles.backgroundOrbBlue,
            { backgroundColor: variant.backgroundOrbs[1] },
          ]}
        />
        <View
          style={[
            styles.backgroundOrb,
            styles.backgroundOrbYellow,
            { backgroundColor: variant.backgroundOrbs[2] },
          ]}
        />

        <SparkleField
          opacity={sparkleOpacity}
          floatY={floatY}
          sparkles={variant.sparkles}
        />
        <GlowBurst
          opacity={glowOpacity}
          ringScale={ringScale}
          glowOuterColor={variant.glowOuterColor}
          glowInnerColor={variant.glowInnerColor}
          ringColor={variant.ringColor}
          centerSparkle={variant.centerSparkle}
          centerSparkleColor={variant.centerSparkleColor}
        />

        <PhaseGuide activePhase="reward" />

        <View style={styles.copyWrap}>
          <Text style={styles.title}>
            {isNewUnlock ? 'New friend!' : 'Friend again!'}
          </Text>
          <Animated.View
            style={[
              styles.helperPill,
              {
                borderColor: variant.helperBorderColor,
                opacity: promptOpacity,
                transform: [{ translateY: cueY }, { scale: cueScale }],
              },
            ]}
          >
            <Text style={styles.helperEmoji}>{isCollecting ? '👜' : '👇'}</Text>
            <Text style={styles.helperText}>{helperText}</Text>
          </Animated.View>
        </View>

        <Animated.View
          style={[
            styles.focusHalo,
            {
              backgroundColor: variant.focusHaloColor,
              opacity: focusOpacity,
              transform: [{ scale: focusScale }],
            },
          ]}
        />

        <Animated.View
          style={[
            styles.cardOuter,
            {
              opacity: exitOpacity,
              transform: [{ translateY: exitY }, { scale: exitScale }],
            },
          ]}
        >
          {variant.orbitToys.map(({ icon, backgroundColor, ...orbit }, index) => (
            <Animated.View
              key={`${variant.id}-${index}`}
              style={[
                styles.orbitBubble,
                orbit,
                {
                  backgroundColor,
                  transform: [{ scale: charmScale }],
                },
              ]}
            >
              <Text style={styles.orbitIcon}>{icon}</Text>
            </Animated.View>
          ))}

          <Pressable
            style={({ pressed }) => [pressed && styles.toyPressed]}
            onPress={handleToyTap}
            accessibilityRole="button"
            accessibilityLabel={`Tap the ${item.name} toy`}
          >
            <Animated.View style={{ transform: [{ rotate: spinRotate }] }}>
              <Animated.View
                style={[
                  styles.itemWrap,
                  {
                    backgroundColor: item.bgColor,
                    borderColor: isNewUnlock
                      ? 'rgba(255,255,255,0.82)'
                      : 'rgba(255,255,255,0.56)',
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
                  <Text style={styles.badgeEmoji}>{isNewUnlock ? '✨' : '💖'}</Text>
                  <Text style={styles.badgeText}>
                    {isNewUnlock ? 'Brand new toy' : 'Yay again'}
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

        <View style={styles.bagTrail}>
          {Array.from({ length: isNewUnlock ? 4 : 3 }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.bagTrailDot,
                {
                  backgroundColor: variant.bagTrailColor,
                  opacity: 1 - index * 0.18,
                },
              ]}
            />
          ))}
        </View>

        <Animated.View
          style={[
            styles.bagPill,
            isCollecting && styles.bagPillActive,
            {
              borderColor: isCollecting
                ? variant.ringColor
                : variant.helperBorderColor,
              transform: [{ scale: bagScale }],
            },
          ]}
        >
          <Text style={styles.bagEmoji}>👜</Text>
          <Text style={styles.bagText}>{isCollecting ? 'Coming in!' : 'Bag'}</Text>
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  backgroundOrb: {
    position: 'absolute',
  },
  backgroundOrbPink: {
    top: 70,
    left: -24,
    width: 190,
    height: 190,
    borderRadius: 95,
  },
  backgroundOrbBlue: {
    right: -28,
    top: 220,
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  backgroundOrbYellow: {
    bottom: 150,
    left: -18,
    width: 138,
    height: 138,
    borderRadius: 69,
  },
  copyWrap: {
    marginTop: 8,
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
  helperPill: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
  },
  helperEmoji: {
    fontSize: 20,
  },
  helperText: {
    fontSize: 18,
    color: '#6C5963',
    fontWeight: '800',
  },
  focusHalo: {
    position: 'absolute',
    top: '34%',
    width: 320,
    height: 320,
    borderRadius: 160,
  },
  cardOuter: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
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
    shadowColor: '#C0836E',
    shadowOpacity: 0.2,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 14 },
    elevation: 10,
  },
  badge: {
    position: 'absolute',
    top: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.82)',
  },
  badgeEmoji: {
    fontSize: 14,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.2,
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
  bagTrail: {
    position: 'absolute',
    bottom: 140,
    alignItems: 'center',
    gap: 8,
  },
  bagTrailDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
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
  },
  bagPillActive: {
    backgroundColor: '#FFF9E8',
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
