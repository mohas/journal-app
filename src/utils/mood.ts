export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodConfig {
  level: MoodLevel;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
}

export const MOOD_CONFIGS: Record<MoodLevel, MoodConfig> = {
  1: {
    level: 1,
    label: 'خیلی بد',
    emoji: '😢',
    color: '#E57373',
    bgColor: 'bg-mood-very-sad/10'
  },
  2: {
    level: 2,
    label: 'ناراحت',
    emoji: '😔',
    color: '#FFB74D',
    bgColor: 'bg-mood-sad/10'
  },
  3: {
    level: 3,
    label: 'معمولی',
    emoji: '😐',
    color: '#FFF59D',
    bgColor: 'bg-mood-neutral/20'
  },
  4: {
    level: 4,
    label: 'خوشحال',
    emoji: '😊',
    color: '#81C784',
    bgColor: 'bg-mood-happy/10'
  },
  5: {
    level: 5,
    label: 'هالی',
    emoji: '😄',
    color: '#4DB6AC',
    bgColor: 'bg-mood-very-happy/10'
  }
};

export function getMoodConfig(level: MoodLevel): MoodConfig {
  return MOOD_CONFIGS[level];
}