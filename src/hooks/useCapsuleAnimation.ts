import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export function useCapsuleAnimation() {
  const dropY = useRef(new Animated.Value(-220)).current;
  const scale = useRef(new Animated.Value(0.8)).current;
  const floatY = useRef(new Animated.Value(0)).current;
  const wobble = useRef(new Animated.Value(0)).current;
  const shadowScale = useRef(new Animated.Value(0.85)).current;
  const promptOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    dropY.setValue(-220);
    scale.setValue(0.8);
    floatY.setValue(0);
    wobble.setValue(0);
    shadowScale.setValue(0.85);
    promptOpacity.setValue(0);

    const enterAnimation = Animated.sequence([
      Animated.delay(180),
      Animated.parallel([
        Animated.timing(dropY, {
          toValue: 16,
          duration: 640,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(scale, {
            toValue: 1.08,
            duration: 540,
            useNativeDriver: true,
          }),
          Animated.spring(scale, {
            toValue: 1,
            friction: 7,
            tension: 80,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.delay(420),
          Animated.timing(promptOpacity, {
            toValue: 1,
            duration: 700,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]);

    const floatAnimation = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(floatY, {
            toValue: -12,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(floatY, {
            toValue: 0,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(wobble, {
            toValue: 1,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(wobble, {
            toValue: -1,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(shadowScale, {
            toValue: 1,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(shadowScale, {
            toValue: 0.85,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    enterAnimation.start(({ finished }) => {
      if (finished) {
        floatAnimation.start();
      }
    });

    return () => {
      enterAnimation.stop();
      floatAnimation.stop();
    };
  }, [dropY, floatY, promptOpacity, scale, shadowScale, wobble]);

  const rotation = wobble.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-7deg', '0deg', '7deg'],
  });

  return { dropY, scale, floatY, rotation, shadowScale, promptOpacity };
}
