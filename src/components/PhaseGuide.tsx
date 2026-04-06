import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

type PhaseKey = 'machine' | 'capsule' | 'reward';

type Props = {
  activePhase: PhaseKey;
};

const PHASES: { key: PhaseKey; icon: string; label: string }[] = [
  { key: 'machine', icon: '🎰', label: 'Spin' },
  { key: 'capsule', icon: '🫧', label: 'Open' },
  { key: 'reward', icon: '🎁', label: 'Yay' },
];

export default function PhaseGuide({ activePhase }: Props) {
  const activeIndex = PHASES.findIndex((phase) => phase.key === activePhase);

  return (
    <View style={styles.row}>
      {PHASES.map((phase, index) => {
        const isComplete = index < activeIndex;
        const isActive = index === activeIndex;

        return (
          <View
            key={phase.key}
            style={[
              styles.step,
              isComplete && styles.stepComplete,
              isActive && styles.stepActive,
            ]}
          >
            <Text style={styles.stepIcon}>{isComplete ? '✓' : phase.icon}</Text>
            <Text
              style={[
                styles.stepLabel,
                isActive && styles.stepLabelActive,
                isComplete && styles.stepLabelComplete,
              ]}
            >
              {phase.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 18,
    marginBottom: 18,
  },
  step: {
    minWidth: 86,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.55)',
    borderWidth: 2,
    borderColor: '#F7DDE7',
  },
  stepComplete: {
    backgroundColor: '#FFEAAF',
    borderColor: '#FFE29B',
  },
  stepActive: {
    backgroundColor: '#FFFFFF',
    borderColor: '#FF9FC3',
    transform: [{ scale: 1.04 }],
  },
  stepIcon: {
    fontSize: 18,
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: '800',
    color: '#8B7881',
  },
  stepLabelActive: {
    color: '#5D3344',
  },
  stepLabelComplete: {
    color: '#7A5A17',
  },
});
