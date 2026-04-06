import type { DimensionValue } from 'react-native';
import type { Item } from '../types/item';

export type SparkleSpec = {
  top?: DimensionValue;
  bottom?: DimensionValue;
  left?: DimensionValue;
  right?: DimensionValue;
  fontSize: number;
  icon: string;
  color: string;
};

export type OrbitToySpec = {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  icon: string;
  backgroundColor: string;
};

export type RevealVariant = {
  id: string;
  backgroundOrbs: [string, string, string];
  focusHaloColor: string;
  helperBorderColor: string;
  glowOuterColor: string;
  glowInnerColor: string;
  ringColor: string;
  centerSparkle: string;
  centerSparkleColor: string;
  bagTrailColor: string;
  orbitToys: OrbitToySpec[];
  sparkles: SparkleSpec[];
};

export const ITEMS: Item[] = [
  { id: 'sakura', name: 'Sakura', emoji: '🌸', bgColor: '#FFE3EF' },
  { id: 'train', name: 'Red Train', emoji: '🚂', bgColor: '#FFE2E2' },
  { id: 'lucky-cat', name: 'Lucky Cat', emoji: '🐱', bgColor: '#FFF0D8' },
  { id: 'onigiri', name: 'Onigiri', emoji: '🍙', bgColor: '#F1F5FF' },
  { id: 'taiyaki', name: 'Taiyaki', emoji: '🐟', bgColor: '#FFE9D1' },
  { id: 'rabbit', name: 'Little Rabbit', emoji: '🐰', bgColor: '#FBE7FF' },
  { id: 'koi', name: 'Koi Fish', emoji: '🐠', bgColor: '#E4F7FF' },
  { id: 'lantern', name: 'Festival Lantern', emoji: '🏮', bgColor: '#FFE7D6' },
  { id: 'candy', name: 'Rainbow Candy', emoji: '🍬', bgColor: '#F4E8FF' },
  { id: 'panda', name: 'Tiny Panda', emoji: '🐼', bgColor: '#F0F0F0' },
  { id: 'moon', name: 'Moon Charm', emoji: '🌙', bgColor: '#EEF0FF' },
  { id: 'tea', name: 'Tea Cup', emoji: '🍵', bgColor: '#E6F8E8' },
];

export const CAPSULE_COLORS: [string, string][] = [
  ['#FF8FB1', '#FFD166'],
  ['#8EC5FF', '#B8F2E6'],
  ['#C9A7FF', '#FFE29A'],
  ['#FFB3C6', '#BDE0FE'],
  ['#FFD6A5', '#CAFFBF'],
  ['#F7A8FF', '#A8E6CF'],
  ['#FFB08A', '#FFE88F'],
  ['#A7C7FF', '#FFD5EC'],
  ['#BCEB8F', '#FFD4A8'],
  ['#FFD1DC', '#B8E0FF'],
];

export const REVEAL_VARIANTS: RevealVariant[] = [
  {
    id: 'sunny-candy',
    backgroundOrbs: ['#FFE5EF', '#DEF4FF', '#FFF1A8'],
    focusHaloColor: '#FFDFA2',
    helperBorderColor: '#FFDCE7',
    glowOuterColor: '#FFF0B8',
    glowInnerColor: '#FFF8DB',
    ringColor: '#FFE18B',
    centerSparkle: '✨',
    centerSparkleColor: '#FFD857',
    bagTrailColor: 'rgba(255, 192, 213, 0.9)',
    orbitToys: [
      { top: 20, left: -18, icon: '⭐', backgroundColor: '#FFF3A8' },
      { top: 54, right: -20, icon: '💖', backgroundColor: '#FFD3E8' },
      { bottom: 52, left: -20, icon: '🌈', backgroundColor: '#DFF3FF' },
      { bottom: 18, right: -16, icon: '✨', backgroundColor: '#FFE4B5' },
    ],
    sparkles: [
      { top: '13%', left: '14%', fontSize: 28, icon: '⭐', color: '#FFCF44' },
      { top: '18%', right: '16%', fontSize: 20, icon: '💖', color: '#FF7DBB' },
      { top: '30%', left: '8%', fontSize: 18, icon: '✨', color: '#F6B93B' },
      { top: '26%', right: '11%', fontSize: 26, icon: '🎈', color: '#FF8F78' },
      { bottom: '27%', left: '12%', fontSize: 20, icon: '🌈', color: '#70B7FF' },
      { bottom: '20%', right: '16%', fontSize: 24, icon: '🫧', color: '#7FE1FF' },
      { bottom: '12%', left: '28%', fontSize: 16, icon: '✨', color: '#F6B93B' },
      { bottom: '14%', right: '28%', fontSize: 18, icon: '⭐', color: '#FFD857' },
    ],
  },
  {
    id: 'bubble-garden',
    backgroundOrbs: ['#E4FFF2', '#E0F1FF', '#FFF5D8'],
    focusHaloColor: '#D9F6E8',
    helperBorderColor: '#D6F0E5',
    glowOuterColor: '#E7FFF5',
    glowInnerColor: '#F6FFFB',
    ringColor: '#BFEFD8',
    centerSparkle: '🫧',
    centerSparkleColor: '#8DDCF6',
    bagTrailColor: 'rgba(174, 227, 204, 0.95)',
    orbitToys: [
      { top: 18, left: -18, icon: '🍀', backgroundColor: '#DDF6D8' },
      { top: 52, right: -22, icon: '🫧', backgroundColor: '#DFF5FF' },
      { bottom: 54, left: -18, icon: '🌼', backgroundColor: '#FFF0B8' },
      { bottom: 18, right: -18, icon: '✨', backgroundColor: '#F2E7FF' },
    ],
    sparkles: [
      { top: '12%', left: '18%', fontSize: 24, icon: '🫧', color: '#79D7F7' },
      { top: '21%', right: '14%', fontSize: 20, icon: '✨', color: '#F7C84D' },
      { top: '29%', left: '10%', fontSize: 18, icon: '🌼', color: '#F8C74E' },
      { top: '32%', right: '9%', fontSize: 22, icon: '🍀', color: '#85D38F' },
      { bottom: '29%', left: '14%', fontSize: 18, icon: '🫧', color: '#8FE0FF' },
      { bottom: '23%', right: '12%', fontSize: 24, icon: '💚', color: '#7FCF9A' },
      { bottom: '11%', left: '30%', fontSize: 16, icon: '✨', color: '#F7C84D' },
      { bottom: '16%', right: '30%', fontSize: 18, icon: '⭐', color: '#FFD76B' },
    ],
  },
  {
    id: 'sunset-parade',
    backgroundOrbs: ['#FFE7D9', '#F1E4FF', '#FFF2B8'],
    focusHaloColor: '#FFE2BF',
    helperBorderColor: '#FFD8C9',
    glowOuterColor: '#FFEAC5',
    glowInnerColor: '#FFF6E5',
    ringColor: '#FFC88C',
    centerSparkle: '🎈',
    centerSparkleColor: '#FF9A67',
    bagTrailColor: 'rgba(255, 180, 146, 0.95)',
    orbitToys: [
      { top: 16, left: -18, icon: '🎈', backgroundColor: '#FFD7C7' },
      { top: 52, right: -18, icon: '⭐', backgroundColor: '#FFF0AF' },
      { bottom: 54, left: -22, icon: '🧡', backgroundColor: '#FFE3D5' },
      { bottom: 20, right: -16, icon: '✨', backgroundColor: '#F1E3FF' },
    ],
    sparkles: [
      { top: '14%', left: '16%', fontSize: 26, icon: '🎈', color: '#FF9C72' },
      { top: '18%', right: '18%', fontSize: 20, icon: '⭐', color: '#F8C94C' },
      { top: '30%', left: '8%', fontSize: 18, icon: '✨', color: '#FFB36D' },
      { top: '28%', right: '10%', fontSize: 24, icon: '🧡', color: '#FF8B6D' },
      { bottom: '28%', left: '14%', fontSize: 18, icon: '🌈', color: '#89B1FF' },
      { bottom: '22%', right: '14%', fontSize: 24, icon: '💖', color: '#F59BC9' },
      { bottom: '12%', left: '32%', fontSize: 16, icon: '✨', color: '#F8C94C' },
      { bottom: '15%', right: '27%', fontSize: 18, icon: '🎈', color: '#FFAD84' },
    ],
  },
  {
    id: 'moon-snuggle',
    backgroundOrbs: ['#ECE6FF', '#E2F0FF', '#FFF7DA'],
    focusHaloColor: '#E8E3FF',
    helperBorderColor: '#E6DFFF',
    glowOuterColor: '#F0EBFF',
    glowInnerColor: '#FAF8FF',
    ringColor: '#D5C6FF',
    centerSparkle: '🌟',
    centerSparkleColor: '#F4C95D',
    bagTrailColor: 'rgba(201, 183, 255, 0.9)',
    orbitToys: [
      { top: 20, left: -18, icon: '🌙', backgroundColor: '#E8E1FF' },
      { top: 58, right: -20, icon: '⭐', backgroundColor: '#FFF0B5' },
      { bottom: 52, left: -18, icon: '☁️', backgroundColor: '#EFF7FF' },
      { bottom: 18, right: -16, icon: '✨', backgroundColor: '#F7EAFF' },
    ],
    sparkles: [
      { top: '13%', left: '15%', fontSize: 26, icon: '🌙', color: '#A99AF0' },
      { top: '19%', right: '17%', fontSize: 20, icon: '⭐', color: '#F5CB5F' },
      { top: '30%', left: '9%', fontSize: 18, icon: '✨', color: '#B6A8FF' },
      { top: '27%', right: '11%', fontSize: 22, icon: '☁️', color: '#93B7E7' },
      { bottom: '28%', left: '13%', fontSize: 18, icon: '🌟', color: '#FFD96C' },
      { bottom: '21%', right: '16%', fontSize: 24, icon: '🫧', color: '#A6DFFC' },
      { bottom: '12%', left: '29%', fontSize: 16, icon: '✨', color: '#BEACFF' },
      { bottom: '15%', right: '28%', fontSize: 18, icon: '⭐', color: '#F5CB5F' },
    ],
  },
];
