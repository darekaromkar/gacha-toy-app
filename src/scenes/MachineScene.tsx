import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type Props = {
  uniqueFound: number;
  totalItems: number;
  onSpin: () => void;
  onOpenBag: () => void;
};

const TOY_BALLS = [
  { top: 34, left: 34, color: '#FF8EB2' },
  { top: 56, left: 108, color: '#FFD764' },
  { top: 44, right: 38, color: '#73C3FF' },
  { top: 108, left: 58, color: '#97E6B8' },
  { top: 120, left: 134, color: '#C4A1FF' },
  { top: 142, right: 54, color: '#FFA67E' },
] as const;

export default function MachineScene({
  uniqueFound,
  totalItems,
  onSpin,
  onOpenBag,
}: Props) {
  const bobY = useRef(new Animated.Value(0)).current;
  const glowOpacity = useRef(new Animated.Value(0.28)).current;

  useEffect(() => {
    const bobLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(bobY, {
          toValue: -6,
          duration: 2200,
          useNativeDriver: true,
        }),
        Animated.timing(bobY, {
          toValue: 0,
          duration: 2200,
          useNativeDriver: true,
        }),
      ])
    );

    const glowLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(glowOpacity, {
          toValue: 0.48,
          duration: 2400,
          useNativeDriver: true,
        }),
        Animated.timing(glowOpacity, {
          toValue: 0.28,
          duration: 2400,
          useNativeDriver: true,
        }),
      ])
    );

    bobLoop.start();
    glowLoop.start();

    return () => {
      bobLoop.stop();
      glowLoop.stop();
    };
  }, [bobY, glowOpacity]);

  const progressWidth = `${(uniqueFound / totalItems) * 100}%` as `${number}%`;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <View style={styles.container}>
        <View style={styles.backgroundBlobLeft} />
        <View style={styles.backgroundBlobRight} />
        <Animated.View style={[styles.spotlight, { opacity: glowOpacity }]} />

        <View style={styles.topBar}>
          <View style={styles.collectionCard}>
            <Text style={styles.collectionLabel}>Collection</Text>
            <Text style={styles.collectionValue}>
              {uniqueFound}/{totalItems} toys found
            </Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: progressWidth }]} />
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [styles.bagButton, pressed && styles.bagPressed]}
            onPress={onOpenBag}
          >
            <Text style={styles.bagEmoji}>👜</Text>
          </Pressable>
        </View>

        <View style={styles.center}>
          <Text style={styles.title}>Gacha Toy Box</Text>
          <Text style={styles.subtitle}>Tap the machine to get a surprise toy</Text>

          <Pressable
            style={({ pressed }) => [styles.machinePressable, pressed && styles.machinePressed]}
            onPress={onSpin}
          >
            <Animated.View
              style={[styles.machineWrap, { transform: [{ translateY: bobY }] }]}
            >
              <View style={styles.machineTop} />

              <View style={styles.machine}>
                <View style={styles.glass}>
                  <View style={styles.glassShine} />
                  <View style={styles.glassDot} />

                  {TOY_BALLS.map(({ color, ...style }, index) => (
                    <View
                      key={index}
                      style={[styles.toyBall, style, { backgroundColor: color }]}
                    >
                      <View style={styles.toyBallDot} />
                    </View>
                  ))}
                </View>

                <View style={styles.body}>
                  <View style={styles.panelRow}>
                    <View style={styles.coinPanel}>
                      <View style={styles.coinSlot} />
                      <View style={styles.coinButton} />
                    </View>

                    <View style={styles.handleWrap}>
                      <View style={styles.handleStem} />
                      <View style={styles.handleKnob} />
                    </View>
                  </View>

                  <View style={styles.chuteWrap}>
                    <View style={styles.chuteTop} />
                    <View style={styles.chute} />
                  </View>
                </View>
              </View>
            </Animated.View>
          </Pressable>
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
  backgroundBlobLeft: {
    position: 'absolute',
    top: 108,
    left: -42,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FFE3EF',
  },
  backgroundBlobRight: {
    position: 'absolute',
    bottom: 150,
    right: -30,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#DFF3FF',
  },
  spotlight: {
    position: 'absolute',
    top: 250,
    alignSelf: 'center',
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#FFE7A6',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collectionCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#F9CFE1',
  },
  collectionLabel: {
    fontSize: 13,
    color: '#8A727A',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  collectionValue: {
    fontSize: 18,
    color: '#2A1B22',
    fontWeight: '900',
    marginTop: 4,
  },
  progressTrack: {
    height: 10,
    borderRadius: 999,
    backgroundColor: '#F8DCE8',
    marginTop: 10,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: '#FF86B6',
  },
  bagButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#F9D5E5',
  },
  bagPressed: {
    transform: [{ scale: 0.95 }],
  },
  bagEmoji: {
    fontSize: 28,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: '#29151E',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#654D59',
    marginTop: 10,
    marginBottom: 24,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  machinePressable: {
    alignItems: 'center',
  },
  machinePressed: {
    transform: [{ scale: 0.98 }],
  },
  machineWrap: {
    alignItems: 'center',
  },
  machineTop: {
    width: 228,
    height: 28,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    backgroundColor: '#FF93BA',
    marginBottom: -6,
    zIndex: 1,
  },
  machine: {
    width: 260,
    alignItems: 'center',
  },
  glass: {
    width: 232,
    height: 240,
    borderTopLeftRadius: 116,
    borderTopRightRadius: 116,
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderWidth: 6,
    borderColor: '#FFD3E3',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  glassShine: {
    position: 'absolute',
    top: 18,
    left: 24,
    width: 44,
    height: 120,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.38)',
  },
  glassDot: {
    position: 'absolute',
    top: 42,
    right: 34,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  toyBall: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toyBallDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.6)',
  },
  body: {
    width: 248,
    backgroundColor: '#FF729D',
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    paddingTop: 18,
    paddingHorizontal: 20,
    paddingBottom: 24,
    marginTop: -6,
  },
  panelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  coinPanel: {
    width: 104,
    height: 90,
    borderRadius: 22,
    backgroundColor: '#F7BDD4',
    borderWidth: 4,
    borderColor: '#FFE1EC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinSlot: {
    width: 56,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#8E5E6F',
    marginBottom: 12,
  },
  coinButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF2A1',
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  handleWrap: {
    width: 94,
    height: 94,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleStem: {
    position: 'absolute',
    width: 22,
    height: 72,
    borderRadius: 12,
    backgroundColor: '#FFF7FB',
    transform: [{ rotate: '38deg' }],
  },
  handleKnob: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#FFF2A1',
    borderWidth: 5,
    borderColor: '#FFFFFF',
  },
  chuteWrap: {
    alignItems: 'center',
    marginTop: 18,
  },
  chuteTop: {
    width: 108,
    height: 18,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: '#FFC7DB',
  },
  chute: {
    width: 126,
    height: 40,
    borderRadius: 18,
    backgroundColor: '#8D5569',
    borderWidth: 4,
    borderColor: '#FFCBDE',
    marginTop: -2,
  },
});
