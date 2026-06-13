import { View, Text, TouchableOpacity } from 'react-native';
import type { SortBy } from '../../stores/hobbyStore';

type Props = {
  sortBy: SortBy;
  onSort: (sort: SortBy) => void;
};

const OPTIONS: { label: string; value: SortBy }[] = [
  { label: 'Easiest first', value: 'barrier' },
  { label: 'Cost ↑', value: 'cost' },
  { label: 'A–Z', value: 'name' },
];

export default function HobbyFilter({ sortBy, onSort }: Props) {
  return (
    <View className="flex-row gap-2 py-2">
      {OPTIONS.map((opt) => (
        <TouchableOpacity
          key={opt.value}
          onPress={() => onSort(opt.value)}
          className={`rounded-full px-3 py-1.5 border ${
            sortBy === opt.value
              ? 'bg-brand-primary border-brand-primary'
              : 'bg-white border-brand-mist'
          }`}
          activeOpacity={0.7}
        >
          <Text
            className={`text-xs font-semibold tracking-wide ${
              sortBy === opt.value ? 'text-white' : 'text-brand-ghost'
            }`}
          >
            {opt.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
