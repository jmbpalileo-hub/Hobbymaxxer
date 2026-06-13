import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import type { SavedHobby } from '../../types';

type Props = {
  savedHobby: SavedHobby;
  onStatusChange: (id: string, status: SavedHobby['status']) => void;
};

const STATUS_OPTIONS: { value: SavedHobby['status']; label: string }[] = [
  { value: 'saved', label: 'Saved' },
  { value: 'started', label: 'Started' },
  { value: 'active', label: 'Active' },
];

const STATUS_ACTIVE: Record<SavedHobby['status'], { bg: string; text: string }> = {
  saved:   { bg: 'bg-brand-light',       text: 'text-brand-primary' },
  started: { bg: 'bg-status-warnBg',     text: 'text-status-warn'   },
  active:  { bg: 'bg-brand-accentLight', text: 'text-brand-accent'  },
};

export default function SavedHobbyCard({ savedHobby, onStatusChange }: Props) {
  const hobby = savedHobby.hobby;
  if (!hobby) return null;

  const active = STATUS_ACTIVE[savedHobby.status];

  return (
    <View className="bg-white rounded-2xl mb-3 overflow-hidden"
      style={{ shadowColor: '#1A3C2E', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1 }}>
      {hobby.category && (
        <View style={{ height: 3, backgroundColor: hobby.category.color }} />
      )}
      <View className="p-4">
        <TouchableOpacity onPress={() => router.push(`/hobby/${hobby.id}`)} activeOpacity={0.7}>
          <View className="flex-row items-start justify-between mb-1">
            <Text className="text-base font-bold text-brand-dark flex-1 mr-2 tracking-tight" numberOfLines={1}>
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
          <Text className="text-sm font-bold text-brand-primary mb-3 tabular-nums">
            ${hobby.cost_min}–${hobby.cost_max}
            <Text className="text-xs font-normal text-brand-ghost">/mo</Text>
          </Text>
        </TouchableOpacity>

        <View className="flex-row gap-2">
          {STATUS_OPTIONS.map((opt) => {
            const isActive = savedHobby.status === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                onPress={() => onStatusChange(savedHobby.id, opt.value)}
                className={`flex-1 py-1.5 rounded-xl items-center ${
                  isActive ? active.bg : 'bg-brand-page'
                }`}
                activeOpacity={0.7}
              >
                <Text
                  className={`text-xs font-bold tracking-wide ${
                    isActive ? active.text : 'text-brand-ghost'
                  }`}
                >
                  {opt.label.toUpperCase()}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}
