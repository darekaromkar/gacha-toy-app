import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

export function useMachineIdleAnimation() {
  const bobY = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0.26)).current;
  const haloScale = useRef(new Animated.Value(0.96)).current;
  const haloOpacity = useRef(new Animated.Value(0.22)).current;
  const cueY = useRef(new Animated.Value(0)).current;
  const cueScale = useRef(new Animated.Value(1)).current;
  const knobScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    bobY.setValue(0);
    glowOpacity.setValue(0.26);
    haloScale.setValue(0.96);
    haloOpacity.setValue(0.22);
    cueY.setValue(0);
    cueScale.setValue(1);
    knobScale.setValue(1);

    const machineLoop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(bobY, {
            toValue: -6,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(bobY, {
            toValue: 0,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(glowOpacity, {
            toValue: 0.42,
            duration: 2000,
            useNativeDriver: true,
          }),
          Animated.timing(glowOpacity, {
            toValue: 0.26,
            duration: 2000,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    const haloLoop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(haloScale, {
            toValue: 1.06,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(haloScale, {
            toValue: 0.96,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(haloOpacity, {
            toValue: 0.36,
            duration: 1800,
            useNativeDriver: true,
          }),
          Animated.timing(haloOpacity, {
            toValue: 0.22,
            duration: 1800,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    const cueLoop = Animated.loop(
      Animated.parallel([
        Animated.sequence([
          Animated.timing(cueY, {
            toValue: -7,
            duration: 900,
            useNativeDriver: true,
          }),
          Animated.timing(cueY, {
            toValue: 0,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(cueScale, {
            toValue: 1.04,
            duration: 900,
            useNativeDriver: true,
          }),
          Animated.timing(cueScale, {
            toValue: 1,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
        Animated.sequence([
          Animated.timing(knobScale, {
            toValue: 1.08,
            duration: 900,
            useNativeDriver: true,
          }),
          Animated.timing(knobScale, {
            toValue: 1,
            duration: 900,
            useNativeDriver: true,
          }),
        ]),
      ])
    );

    machineLoop.start();
    haloLoop.start();
    cueLoop.start();

    return () => {
      machineLoop.stop();
      haloLoop.stop();
      cueLoop.stop();
    };
  }, [bobY, cueScale, cueY, glowOpacity, haloOpacity, haloScale, knobScale]);

  return {
    bobY,
    glowOpacity,
    haloScale,
    haloOpacity,
    cueY,
    cueScale,
    knobScale,
  };
}
