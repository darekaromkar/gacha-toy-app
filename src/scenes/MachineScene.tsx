import { StatusBar } from 'expo-status-bar';
import React from 'react';
import {
  Animated,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import PhaseGuide from '../components/PhaseGuide';
import { useMachineIdleAnimation } from '../hooks/useMachineIdleAnimation';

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
  const {
    bobY,
    glowOpacity,
    haloScale,
    haloOpacity,
    cueY,
    cueScale,
    knobScale,
  } = useMachineIdleAnimation();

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
            <Text style={styles.collectionLabel}>Toy friends</Text>
            <Text style={styles.collectionValue}>{uniqueFound + ' / ' + totalItems}</Text>
            <Text style={styles.collectionHint}>found</Text>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: progressWidth }]} />
            </View>
          </View>

          <Pressable
            style={({ pressed }) => [styles.bagButton, pressed && styles.bagPressed]}
            onPress={onOpenBag}
            accessibilityRole="button"
            accessibilityLabel="Open toy bag"
          >
            <Text style={styles.bagEmoji}>👜</Text>
            <Text style={styles.bagLabel}>Bag</Text>
          </Pressable>
        </View>

        <PhaseGuide activePhase="machine" />

        <View style={styles.heroCopy}>
          <Text style={styles.title}>Toy Time</Text>
          <Text style={styles.subtitle}>Tap the pink machine</Text>
        </View>

        <View style={styles.center}>
          <View style={styles.machineStage}>
            <Animated.View
              style={[
                styles.machineHalo,
                {
                  opacity: haloOpacity,
                  transform: [{ scale: haloScale }],
                },
              ]}
            />

            <Pressable
              style={({ pressed }) => [
                styles.machinePressable,
                pressed && styles.machinePressed,
              ]}
              onPress={onSpin}
              accessibilityRole="button"
              accessibilityLabel="Spin the gacha machine"
            >
              <View style={styles.machineFrame}>
                <Animated.View
                  style={[
                    styles.tapCue,
                    {
                      transform: [{ translateY: cueY }, { scale: cueScale }],
                    },
                  ]}
                >
                  <Text style={styles.tapCueEmoji}>👆</Text>
                  <Text style={styles.tapCueSparkle}>✨</Text>
                </Animated.View>

                <Animated.View
                  style={[
                    styles.machineWrap,
                    { transform: [{ translateY: bobY }] },
                  ]}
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
                          <Animated.View
                            style={[
                              styles.handleGlow,
                              {
                                opacity: glowOpacity,
                                transform: [{ scale: knobScale }],
                              },
                            ]}
                          />
                          <View style={styles.handleStem} />
                          <Animated.View style={{ transform: [{ scale: knobScale }] }}>
                            <View style={styles.handleKnob} />
                          </Animated.View>
                        </View>
                      </View>

                      <View style={styles.chuteWrap}>
                        <View style={styles.chuteTop} />
                        <View style={styles.chute} />
                      </View>
                    </View>
                  </View>
                </Animated.View>
              </View>
            </Pressable>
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
    top: 260,
    alignSelf: 'center',
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: '#FFE7A6',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  collectionCard: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 28,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginRight: 12,
    borderWidth: 2,
    borderColor: '#F9CFE1',
  },
  collectionLabel: {
    fontSize: 13,
    color: '#8A727A',
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  collectionValue: {
    fontSize: 26,
    color: '#2A1B22',
    fontWeight: '900',
    marginTop: 2,
  },
  collectionHint: {
    fontSize: 14,
    color: '#816873',
    fontWeight: '700',
    marginTop: 2,
  },
  progressTrack: {
    height: 12,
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
    width: 72,
    height: 72,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#F9D5E5',
    gap: 2,
  },
  bagPressed: {
    transform: [{ scale: 0.95 }],
  },
  bagEmoji: {
    fontSize: 28,
  },
  bagLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: '#855E6E',
  },
  heroCopy: {
    alignItems: 'center',
    marginBottom: 6,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: '#29151E',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    color: '#654D59',
    marginTop: 8,
    textAlign: 'center',
    fontWeight: '700',
  },
  machineStage: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  machineHalo: {
    position: 'absolute',
    width: 332,
    height: 332,
    borderRadius: 166,
    backgroundColor: '#FFDFA2',
  },
  machinePressable: {
    width: '100%',
    alignItems: 'center',
  },
  machinePressed: {
    transform: [{ scale: 0.985 }],
  },
  machineFrame: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 42,
    paddingTop: 34,
    paddingBottom: 46,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.65)',
  },
  machineWrap: {
    alignItems: 'center',
  },
  tapCue: {
    position: 'absolute',
    bottom: 8,
    zIndex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#FFD3E3',
  },
  tapCueEmoji: {
    fontSize: 22,
  },
  tapCueSparkle: {
    fontSize: 20,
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
  handleGlow: {
    position: 'absolute',
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#FFE89B',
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
