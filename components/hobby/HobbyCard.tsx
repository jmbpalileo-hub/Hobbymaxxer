import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import type { Hobby } from '../../types';

type Props = {
  hobby: Hobby;
  onSave?: (hobbyId: string) => void;
  isSaved?: boolean;
};

function BarrierBar({ level }: { level: number }) {
  return (
    <View className="flex-row gap-0.5 items-center">
      {Array.from({ length: 5 }, (_, i) => (
        <View
          key={i}
          className={`h-1.5 w-5 rounded-sm ${i < level ? 'bg-brand-primary' : 'bg-brand-mist'}`}
        />
      ))}
    </View>
  );
}

export default function HobbyCard({ hobby, onSave, isSaved }: Props) {
  return (
    <TouchableOpacity
      onPress={() => router.push(`/hobby/${hobby.id}`)}
      className="bg-white rounded-2xl mb-3 overflow-hidden"
      style={{ shadowColor: '#1A3C2E', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 }}
      activeOpacity={0.75}
    >
      {/* Category colour stripe */}
      {hobby.category && (
        <View style={{ height: 3, backgroundColor: hobby.category.color }} />
      )}

      <View className="p-4">
        {/* Name row */}
        <View className="flex-row items-start justify-between mb-1.5">
          <Text className="text-base font-bold text-brand-dark flex-1 mr-3 tracking-tight" numberOfLines={1}>
            {hobby.name}
          </Text>
          {hobby.category && (
            <View className="rounded-full px-2.5 py-0.5" style={{ backgroundColor: hobby.category.color + '18' }}>
              <Text className="text-xs font-semibold" style={{ color: hobby.category.color }}>
                {hobby.category.name}
              </Text>
            </View>
          )}
        </View>

        <Text className="text-sm text-brand-ghost mb-3 leading-5" numberOfLines={2}>
          {hobby.description}
        </Text>

        {/* Footer row */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-4">
            <Text className="text-sm font-bold text-brand-primary tabular-nums">
              ${hobby.cost_min}–${hobby.cost_max}
              <Text className="text-xs font-normal text-brand-ghost">/mo</Text>
            </Text>
            <BarrierBar level={hobby.barrier_level} />
          </View>

          {onSave && (
            <TouchableOpacity
              onPress={() => onSave(hobby.id)}
              className={`rounded-xl px-3 py-1.5 ${isSaved ? 'bg-brand-light' : 'bg-brand-coral'}`}
              activeOpacity={0.7}
            >
              <Text className={`text-xs font-bold tracking-wide ${isSaved ? 'text-brand-primary' : 'text-white'}`}>
                {isSaved ? 'SAVED' : 'SAVE'}
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}
