import { View, Text } from 'react-native';
import {
  Trophy, Star, Bookmark, Brain, Zap,
  Award, Heart, Flame, Target, Medal,
  type LucideIcon,
} from 'lucide-react-native';
import type { Badge } from '../../types';

const ICON_MAP: Record<string, LucideIcon> = {
  Trophy, Star, Bookmark, Brain, Zap,
  Award, Heart, Flame, Target, Medal,
};

type Props = {
  badge: Badge;
  earned: boolean;
};

export default function BadgeDisplay({ badge, earned }: Props) {
  const Icon = ICON_MAP[badge.icon] ?? Award;
  const color = earned ? badge.color : '#C4D4C8';

  return (
    <View className="items-center gap-2 w-16">
      <View
        className="w-14 h-14 rounded-2xl items-center justify-center"
        style={{ backgroundColor: earned ? color + '1A' : '#F0F4F1' }}
      >
        <Icon size={26} color={color} strokeWidth={earned ? 1.75 : 1.5} />
      </View>
      <Text
        className={`text-xs text-center leading-4 tracking-wide ${
          earned ? 'font-semibold text-brand-dark' : 'font-medium text-brand-ghost'
        }`}
        numberOfLines={2}
      >
        {badge.name}
      </Text>
    </View>
  );
}
