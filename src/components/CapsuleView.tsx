import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  View,
} from 'react-native';

type Props = {
  colors: [string, string];
  onOpen: () => void;
};

export default function CapsuleView({ colors, onOpen }: Props) {
  const dropY = useRef(new Animated.Value(-220)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(dropY, {
        toValue: 0,
        friction: 6,
        tension: 90,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [dropY, scale]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Animated.View
          style={{
            transform: [{ translateY: dropY }, { scale }],
          }}
        >
          <Pressable style={styles.capsule} onPress={onOpen}>
            <View style={[styles.topHalf, { backgroundColor: colors[0] }]} />
            <View style={[styles.bottomHalf, { backgroundColor: colors[1] }]} />
            <View style={styles.middleLine} />
          </Pressable>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8EFF2',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8EFF2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  capsule: {
    width: 170,
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  topHalf: {
    position: 'absolute',
    top: 0,
    width: 170,
    height: 85,
    borderTopLeftRadius: 85,
    borderTopRightRadius: 85,
  },
  bottomHalf: {
    position: 'absolute',
    bottom: 0,
    width: 170,
    height: 85,
    borderBottomLeftRadius: 85,
    borderBottomRightRadius: 85,
  },
  middleLine: {
    width: 176,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
  },
});