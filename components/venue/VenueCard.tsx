import { View, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { MapPin, Star } from 'lucide-react-native';
import type { Venue } from '../../types';

type Props = {
  venue: Venue;
  note?: string | null;
};

function PriceLevel({ level }: { level: number | null }) {
  if (level === null) return null;
  const symbols = level === 0 ? 'Free' : '$'.repeat(level);
  return (
    <Text className="text-xs text-brand-ghost font-medium">{symbols}</Text>
  );
}

export default function VenueCard({ venue, note }: Props) {
  return (
    <TouchableOpacity
      onPress={() => router.push(`/venue/${venue.id}`)}
      className="bg-white rounded-2xl p-4 mb-3"
      style={{ shadowColor: '#1A3C2E', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 }}
      activeOpacity={0.7}
    >
      <View className="flex-row items-start justify-between mb-1">
        <Text className="text-base font-semibold text-brand-dark flex-1 mr-2" numberOfLines={1}>
          {venue.name}
        </Text>
        <PriceLevel level={venue.price_level} />
      </View>

      <View className="flex-row items-center gap-1 mb-1">
        <MapPin size={12} color="#7F9E84" strokeWidth={1.75} />
        <Text className="text-sm text-brand-ghost" numberOfLines={1}>
          {venue.suburb ?? venue.address}
        </Text>
      </View>

      {(venue.google_rating !== null || note) && (
        <View className="flex-row items-center gap-3 mt-1">
          {venue.google_rating !== null && (
            <View className="flex-row items-center gap-1">
              <Star size={12} color="#F59E0B" fill="#F59E0B" strokeWidth={0} />
              <Text className="text-sm text-brand-dark font-medium">
                {venue.google_rating.toFixed(1)}
              </Text>
              {venue.google_review_count !== null && (
                <Text className="text-xs text-brand-ghost">
                  ({venue.google_review_count.toLocaleString()})
                </Text>
              )}
            </View>
          )}
          {note && (
            <View className="bg-brand-light rounded-full px-2.5 py-0.5">
              <Text className="text-xs text-brand-primary font-medium">{note}</Text>
            </View>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
}
