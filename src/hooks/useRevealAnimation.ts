import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export function useRevealAnimation() {
  const scale = useRef(new Animated.Value(0.6)).current;
  const glowOpacity = useRef(new Animated.Value(0.4)).current;
  const sparkleOpacity = useRef(new Animated.Value(0.3)).current;
  const floatY = useRef(new Animated.Value(18)).current;
  const ringScale = useRef(new Animated.Value(0.8)).current;
  const promptOpacity = useRef(new Animated.Value(0)).current;
  const cardTilt = useRef(new Animated.Value(0)).current;
  const spin = useRef(new Animated.Value(0)).current;
  const emojiScale = useRef(new Animated.Value(0.76)).current;

  useEffect(() => {
    scale.setValue(0.6);
    glowOpacity.setValue(0.4);
    sparkleOpacity.setValue(0.3);
    floatY.setValue(18);
    ringScale.setValue(0.8);
    promptOpacity.setValue(0);
    cardTilt.setValue(0);
    spin.setValue(0);
    emojiScale.setValue(0.76);

    const enterAnimation = Animated.parallel([
      Animated.sequence([
        Animated.delay(180),
        Animated.spring(scale, {
          toValue: 1.16,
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
        toValue: 1.12,
        friction: 8,
        tension: 68,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(820),
        Animated.timing(promptOpacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
      Animated.sequence([
        Animated.timing(cardTilt, {
          toValue: 1,
          duration: 420,
          useNativeDriver: true,
        }),
        Animated.timing(cardTilt, {
          toValue: 0,
          duration: 420,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(spin, {
        toValue: 1,
        duration: 1400,
        useNativeDriver: true,
      }),
    ]);

    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.4,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    );

    const sparkleLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(sparkleOpacity, {
          toValue: 1,
          duration: 850,
          useNativeDriver: true,
        }),
        Animated.timing(sparkleOpacity, {
          toValue: 0.35,
          duration: 850,
          useNativeDriver: true,
        }),
      ])
    );

    const ringLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(ringScale, {
          toValue: 1.2,
          duration: 1800,
          useNativeDriver: true,
        }),
        Animated.timing(ringScale, {
          toValue: 1.02,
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
          toValue: 1.06,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(emojiScale, {
          toValue: 0.94,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    );

    enterAnimation.start(({ finished }) => {
      if (finished) {
        floatLoop.start();
        emojiLoop.start();
      }
    });
    glowLoop.start();
    sparkleLoop.start();
    ringLoop.start();

    return () => {
      enterAnimation.stop();
      glowLoop.stop();
      sparkleLoop.stop();
      ringLoop.stop();
      floatLoop.stop();
      emojiLoop.stop();
    };
  }, [
    cardTilt,
    emojiScale,
    floatY,
    glowOpacity,
    promptOpacity,
    ringScale,
    scale,
    sparkleOpacity,
    spin,
  ]);

  const rotate = cardTilt.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '4deg'],
  });

  const spinRotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['-10deg', '380deg'],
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
  };
}
