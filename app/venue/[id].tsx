import { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import {
  MapPin, Star, Phone, Globe, Navigation,
  Clock, ChevronRight,
} from 'lucide-react-native';
import { supabase } from '../../lib/supabase';
import type { Venue, Hobby } from '../../types';

cssInterop(SafeAreaView, { className: 'style' });

type HobbyRow = { note: string | null; hobby: Pick<Hobby, 'id' | 'name' | 'slug'> & { category?: { color: string } } };

function PriceLevel({ level }: { level: number | null }) {
  if (level === null) return null;
  const label = level === 0 ? 'Free' : '$'.repeat(level);
  return (
    <View className="bg-slate-100 rounded-full px-2.5 py-1">
      <Text className="text-xs font-semibold text-slate-600">{label}</Text>
    </View>
  );
}

function openDirections(venue: Venue) {
  const fallback = encodeURIComponent(`${venue.name} ${venue.address}`);
  let url: string;

  if (venue.lat && venue.lng) {
    url =
      Platform.OS === 'ios'
        ? `maps://maps.apple.com/?ll=${venue.lat},${venue.lng}&q=${encodeURIComponent(venue.name)}`
        : `https://www.google.com/maps/search/?api=1&query=${venue.lat},${venue.lng}`;
  } else {
    url =
      Platform.OS === 'ios'
        ? `maps://maps.apple.com/?q=${fallback}`
        : `https://www.google.com/maps/search/?api=1&query=${fallback}`;
  }

  Linking.openURL(url);
}

export default function VenueDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [venue, setVenue] = useState<Venue | null>(null);
  const [hobbies, setHobbies] = useState<HobbyRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    void loadVenue();
  }, [id]);

  async function loadVenue() {
    setLoading(true);
    const [{ data: venueData, error }, { data: hobbyData }] = await Promise.all([
      supabase.from('venues').select('*').eq('id', id).single(),
      supabase
        .from('hobby_venues')
        .select('note, hobby:hobbies(id, name, slug, category:categories(color))')
        .eq('venue_id', id),
    ]);

    if (error) console.error('loadVenue:', error.message);
    else setVenue(venueData as Venue);

    setHobbies((hobbyData ?? []) as unknown as HobbyRow[]);
    setLoading(false);
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center">
        <ActivityIndicator color="#4F46E5" />
      </SafeAreaView>
    );
  }

  if (!venue) {
    return (
      <SafeAreaView className="flex-1 bg-slate-50 items-center justify-center px-5">
        <Text className="text-slate-800 font-semibold text-base mb-2">Venue not found</Text>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-brand-primary text-sm">Go back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const todayName = new Date().toLocaleDateString('en-AU', { weekday: 'long' });
  const hours = venue.hours as Record<string, string> | null;

  return (
    <SafeAreaView className="flex-1 bg-slate-50" edges={['bottom']}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View className="px-5 pt-6 pb-5 bg-white border-b border-slate-200">
          <Text className="text-2xl font-bold text-brand-dark mb-1">{venue.name}</Text>

          <View className="flex-row items-center gap-1.5 mb-3">
            <MapPin size={14} color="#94A3B8" strokeWidth={1.75} />
            <Text className="text-sm text-slate-500 flex-1">
              {venue.suburb ? `${venue.suburb} · ` : ''}{venue.address}
            </Text>
          </View>

          <View className="flex-row items-center gap-3">
            {venue.google_rating !== null && (
              <View className="flex-row items-center gap-1">
                <Star size={14} color="#F59E0B" fill="#F59E0B" strokeWidth={0} />
                <Text className="text-sm font-semibold text-slate-700">
                  {venue.google_rating.toFixed(1)}
                </Text>
                {venue.google_review_count !== null && (
                  <Text className="text-xs text-slate-400">
                    ({venue.google_review_count.toLocaleString()} reviews)
                  </Text>
                )}
              </View>
            )}
            <PriceLevel level={venue.price_level} />
            {venue.is_verified && (
              <View className="bg-brand-accentLight rounded-full px-2.5 py-1">
                <Text className="text-xs font-semibold text-brand-accent">Verified</Text>
              </View>
            )}
          </View>
        </View>

        {/* Actions */}
        <View className="flex-row gap-3 px-5 py-4">
          <TouchableOpacity
            onPress={() => openDirections(venue)}
            className="flex-1 flex-row items-center justify-center gap-2 bg-brand-primary rounded-xl py-3"
            activeOpacity={0.85}
          >
            <Navigation size={16} color="#FFFFFF" strokeWidth={2} />
            <Text className="text-sm font-semibold text-white">Get directions</Text>
          </TouchableOpacity>

          {venue.website && (
            <TouchableOpacity
              onPress={() => Linking.openURL(venue.website!)}
              className="flex-1 flex-row items-center justify-center gap-2 bg-white border border-slate-200 rounded-xl py-3"
              activeOpacity={0.85}
            >
              <Globe size={16} color="#475569" strokeWidth={1.75} />
              <Text className="text-sm font-semibold text-slate-700">Visit website</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Phone */}
        {venue.phone && (
          <TouchableOpacity
            onPress={() => Linking.openURL(`tel:${venue.phone}`)}
            className="mx-5 mb-4 flex-row items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-3.5"
            activeOpacity={0.7}
          >
            <Phone size={16} color="#475569" strokeWidth={1.75} />
            <Text className="flex-1 text-sm text-slate-700">{venue.phone}</Text>
            <ChevronRight size={16} color="#94A3B8" strokeWidth={1.75} />
          </TouchableOpacity>
        )}

        {/* Opening hours */}
        {hours && Object.keys(hours).length > 0 && (
          <View className="mx-5 mb-4 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <View className="flex-row items-center gap-2 px-4 py-3.5 border-b border-slate-100">
              <Clock size={16} color="#475569" strokeWidth={1.75} />
              <Text className="text-sm font-semibold text-slate-800">Opening hours</Text>
            </View>
            {Object.entries(hours).map(([day, time]) => {
              const isToday = day.toLowerCase() === todayName.toLowerCase();
              return (
                <View
                  key={day}
                  className={`flex-row justify-between px-4 py-2.5 ${
                    isToday ? 'bg-brand-light' : ''
                  } border-b border-slate-100`}
                >
                  <Text
                    className={`text-sm font-medium ${
                      isToday ? 'text-brand-primary' : 'text-slate-700'
                    }`}
                  >
                    {day}
                    {isToday && (
                      <Text className="text-xs text-brand-primary"> · Today</Text>
                    )}
                  </Text>
                  <Text
                    className={`text-sm ${
                      isToday ? 'text-brand-primary font-medium' : 'text-slate-500'
                    }`}
                  >
                    {time}
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        {/* Associated hobbies */}
        {hobbies.length > 0 && (
          <View className="px-5">
            <Text className="text-base font-semibold text-slate-800 mb-3">
              Hobbies at this venue
            </Text>
            <View className="flex-row flex-wrap gap-2">
              {hobbies.map((row, i) => {
                const color = row.hobby.category?.color ?? '#4F46E5';
                return (
                  <TouchableOpacity
                    key={i}
                    onPress={() => router.push(`/hobby/${row.hobby.id}`)}
                    className="rounded-full px-3.5 py-1.5"
                    style={{ backgroundColor: color + '22' }}
                    activeOpacity={0.7}
                  >
                    <Text className="text-sm font-medium" style={{ color }}>
                      {row.hobby.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
