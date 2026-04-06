import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export function useRevealAnimation(isNewUnlock: boolean) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const glowOpacity = useRef(new Animated.Value(0.42)).current;
  const sparkleOpacity = useRef(new Animated.Value(0.35)).current;
  const floatY = useRef(new Animated.Value(18)).current;
  const ringScale = useRef(new Animated.Value(0.82)).current;
  const promptOpacity = useRef(new Animated.Value(0)).current;
  const cardTilt = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;
  const emojiScale = useRef(new Animated.Value(0.78)).current;
  const focusScale = useRef(new Animated.Value(0.95)).current;
  const focusOpacity = useRef(new Animated.Value(0.24)).current;
  const cueY = useRef(new Animated.Value(0)).current;
  const cueScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    scale.setValue(0.6);
    glowOpacity.setValue(isNewUnlock ? 0.5 : 0.32);
    sparkleOpacity.setValue(isNewUnlock ? 0.42 : 0.26);
    floatY.setValue(18);
    ringScale.setValue(isNewUnlock ? 0.82 : 0.9);
    promptOpacity.setValue(0);
    cardTilt.setValue(0);
    spin.setValue(0);
    emojiScale.setValue(0.78);
    focusScale.setValue(0.95);
    focusOpacity.setValue(isNewUnlock ? 0.26 : 0.18);
    cueY.setValue(0);
    cueScale.setValue(1);

    const enterAnimation = Animated.parallel([
      Animated.sequence([
        Animated.delay(160),
        Animated.spring(scale, {
          toValue: isNewUnlock ? 1.18 : 1.1,
          friction: 5,
          tension: 100,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 0.98,
          friction: 6,
          tension: 82,
          useNativeDriver: true,
        }),
        Animated.spring(scale, {
          toValue: 1,
          friction: 8,
          tension: 70,
          useNativeDriver: true,
        }),
      ]),
      Animated.spring(floatY, {
        toValue: 0,
        friction: 8,
        tension: 70,
        useNativeDriver: true,
      }),
      Animated.spring(ringScale, {
        toValue: isNewUnlock ? 1.16 : 1.08,
        friction: 8,
        tension: 68,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(520),
        Animated.timing(promptOpacity, {
          toValue: 1,
          duration: 520,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.timing(cardTilt, {
          toValue: 1,
          duration: 380,
          useNativeDriver: true,
        }),
        Animated.timing(cardTilt, {
          toValue: 0,
          duration: 380,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(spin, {
        toValue: 1,
        duration: isNewUnlock ? 1250 : 980,
        useNativeDriver: true,
      }),
    ]);

    const focusLoop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(focusScale, {
            toValue: isNewUnlock ? 1.1 : 1.04,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(focusScale, {
            toValue: 0.95,
            duration: 1500,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(focusOpacity, {
            toValue: isNewUnlock ? 0.42 : 0.26,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(focusOpacity, {
            toValue: isNewUnlock ? 0.26 : 0.18,
            duration: 1500,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(cueY, {
            toValue: -7,
            duration: 920,
            useNativeDriver: true,
          }),
          Animated.timing(cueY, {
            toValue: 0,
            duration: 920,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(cueScale, {
            toValue: 1.04,
            duration: 920,
            useNativeDriver: true,
          }),
          Animated.timing(cueScale, {
            toValue: 1,
            duration: 920,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: isNewUnlock ? 1 : 0.68,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: isNewUnlock ? 0.5 : 0.32,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    );

    const sparkleLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleOpacity, {
          toValue: isNewUnlock ? 1 : 0.74,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(sparkleOpacity, {
          toValue: isNewUnlock ? 0.42 : 0.26,
          duration: 850,
          useNativeDriver: true,
        }),
      ])
    );

    const ringLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(ringScale, {
          toValue: isNewUnlock ? 1.22 : 1.1,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(ringScale, {
          toValue: isNewUnlock ? 1.04 : 0.98,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    );

    const floatLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, {
          toValue: -10,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(floatY, {
          toValue: 2,
          duration: 1800,
          useNativeDriver: true,
        }),
      ])
    );

    const emojiLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(emojiScale, {
          toValue: isNewUnlock ? 1.1 : 1.04,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(emojiScale, {
          toValue: isNewUnlock ? 0.96 : 0.92,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );

    enterAnimation.start(({ finished }) => {
      if (finished) {
        floatLoop.start();
        emojiLoop.start();
        focusLoop.start();
      }
    });
    glowLoop.start();
    sparkleLoop.start();
    ringLoop.start();

    return () => {
      enterAnimation.stop();
      focusLoop.stop();
      glowLoop.stop();
      sparkleLoop.stop();
      ringLoop.stop();
      floatLoop.stop();
      emojiLoop.stop();
    };
  }, [
    cardTilt,
    cueScale,
    cueY,
    emojiScale,
    focusOpacity,
    focusScale,
    floatY,
    glowOpacity,
    isNewUnlock,
    promptOpacity,
    ringScale,
    scale,
    sparkleOpacity,
    spin,
  ]);

  const rotate = cardTilt.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', isNewUnlock ? '5deg' : '3deg'],
  });

  const spinRotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['-8deg', isNewUnlock ? '390deg' : '280deg'],
  });

  return {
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
  };
}
