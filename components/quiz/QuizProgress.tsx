import { View, Text } from 'react-native';

type Props = {
  current: number;
  total: number;
};

export default function QuizProgress({ current, total }: Props) {
  const pct = Math.round((current / total) * 100);
  return (
    <View className="px-5 pt-4 pb-2">
      <View className="flex-row justify-between items-center mb-2.5">
        <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase">
          Question {current} of {total}
        </Text>
        <Text className="text-xs font-bold text-brand-primary">{pct}%</Text>
      </View>
      <View className="h-1 bg-brand-mist rounded-full overflow-hidden">
        <View
          className="h-full bg-brand-primary rounded-full"
          style={{ width: `${pct}%` }}
        />
      </View>
    </View>
  );
}
