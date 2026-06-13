import { View, Text, TouchableOpacity } from 'react-native';
import {
  Coins, Wallet, CreditCard,
  Clock, Timer, Flame,
  Dumbbell, Palette, Brain, Shuffle,
  User, Users, Globe,
  Home, TreePine, ArrowLeftRight,
  BookOpen, GraduationCap, Handshake,
  type LucideIcon,
} from 'lucide-react-native';
import type { QuizQuestion } from '../../constants/quiz';

const ICON_MAP: Record<string, LucideIcon> = {
  Coins, Wallet, CreditCard,
  Clock, Timer, Flame,
  Dumbbell, Palette, Brain, Shuffle,
  User, Users, Globe,
  Home, TreePine, ArrowLeftRight,
  BookOpen, GraduationCap,
  Handshake, HandshakeIcon: Handshake,
};

type Props = {
  question: QuizQuestion;
  selectedValue: string | undefined;
  onSelect: (value: string) => void;
};

export default function QuizCard({ question, selectedValue, onSelect }: Props) {
  return (
    <View className="flex-1 px-5 pt-8">
      <Text className="text-2xl font-extrabold text-brand-dark mb-8 leading-8 tracking-tight">
        {question.question}
      </Text>
      <View className="gap-3">
        {question.options.map((opt) => {
          const selected = selectedValue === opt.value;
          const Icon = ICON_MAP[opt.icon] ?? Brain;
          return (
            <TouchableOpacity
              key={opt.value}
              onPress={() => onSelect(opt.value)}
              activeOpacity={0.75}
              className={`flex-row items-center gap-4 p-4 rounded-2xl border ${
                selected
                  ? 'bg-brand-light border-brand-primary'
                  : 'bg-white border-brand-mist'
              }`}
            >
              <View
                className={`w-11 h-11 rounded-xl items-center justify-center ${
                  selected ? 'bg-brand-primary' : 'bg-brand-page'
                }`}
              >
                <Icon
                  size={20}
                  color={selected ? '#FFFFFF' : '#7F9E84'}
                  strokeWidth={1.75}
                />
              </View>
              <Text
                className={`flex-1 text-base font-semibold ${
                  selected ? 'text-brand-primary' : 'text-brand-dark'
                }`}
              >
                {opt.label}
              </Text>
              {selected && (
                <View className="w-5 h-5 rounded-full bg-brand-primary items-center justify-center">
                  <Text className="text-white text-xs font-bold">✓</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
