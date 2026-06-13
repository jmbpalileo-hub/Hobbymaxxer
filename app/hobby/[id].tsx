import { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { cssInterop } from 'nativewind';
import { ExternalLink, BookmarkPlus, BookmarkCheck } from 'lucide-react-native';
import { supabase } from '../../lib/supabase';
import { checkAndAwardBadges } from '../../lib/badges';
import { useAuthStore } from '../../stores/authStore';
import { useHobbyStore } from '../../stores/hobbyStore';
import VenueCard from '../../components/venue/VenueCard';
import type { Hobby, Venue, AffiliateLink } from '../../types';

cssInterop(SafeAreaView, { className: 'style' });

type HobbyVenueRow = { note: string | null; venue: Venue };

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

function GuideSection({ title, body }: { title: string; body: string }) {
  return (
    <View className="mb-6">
      <Text className="text-base font-bold text-brand-dark mb-2">{title}</Text>
      <Text className="text-sm text-brand-ghost leading-6">{body}</Text>
    </View>
  );
}

export default function HobbyDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { profile } = useAuthStore();
  const { savedHobbies, saveHobby, fetchSavedHobbies } = useHobbyStore();

  const [hobby, setHobby] = useState<Hobby | null>(null);
  const [venues, setVenues] = useState<HobbyVenueRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const isSaved = savedHobbies.some((sh) => sh.hobby_id === id);

  useEffect(() => {
    if (!id) return;
    void loadHobby();
  }, [id]);

  async function loadHobby() {
    setLoading(true);

    const [{ data: hobbyData, error: hobbyError }, { data: venueData }] =
      await Promise.all([
        supabase
          .from('hobbies')
          .select('*, category:categories(*)')
          .eq('id', id)
          .single(),
        supabase
          .from('hobby_venues')
          .select('note, venue:venues(*)')
          .eq('hobby_id', id),
      ]);

    if (hobbyError) {
      console.error('loadHobby:', hobbyError.message);
    } else {
      setHobby(hobbyData as Hobby);
    }

    setVenues((venueData ?? []) as unknown as HobbyVenueRow[]);
    setLoading(false);
  }

  async function handleSave() {
    if (!profile?.id || !hobby) return;
    setSaving(true);

    await saveHobby(profile.id, hobby.id);
    await fetchSavedHobbies(profile.id);

    const newCount = savedHobbies.length + 1;
    const newBadges = await Promise.all([
      checkAndAwardBadges(profile.id, 'first_save'),
      checkAndAwardBadges(profile.id, 'hobby_count', newCount),
    ]);
    const awarded = newBadges.flat().filter(Boolean);

    if (awarded.length > 0) {
      Alert.alert(
        '🏆 Badge earned!',
        awarded.map((b) => b.name).join(', ')
      );
    }

    setSaving(false);
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-brand-page items-center justify-center">
        <ActivityIndicator color="#1A3C2E" />
      </SafeAreaView>
    );
  }

  if (!hobby) {
    return (
      <SafeAreaView className="flex-1 bg-brand-page items-center justify-center px-5">
        <Text className="text-brand-dark font-semibold text-base mb-2">Hobby not found</Text>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Text className="text-brand-primary text-sm">Go back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const guide = hobby.guide_content;
  const affiliates = (hobby.affiliate_links ?? []) as AffiliateLink[];

  return (
    <SafeAreaView className="flex-1 bg-brand-page" edges={['bottom']}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View className="px-5 pt-6 pb-5 bg-white border-b border-brand-mist">
          <View className="flex-row items-center gap-2 mb-3">
            {hobby.category && (
              <View
                className="rounded-full px-3 py-1"
                style={{ backgroundColor: hobby.category.color + '22' }}
              >
                <Text className="text-xs font-semibold" style={{ color: hobby.category.color }}>
                  {hobby.category.name}
                </Text>
              </View>
            )}
          </View>

          <Text className="text-2xl font-extrabold text-brand-dark tracking-tight mb-2">{hobby.name}</Text>
          <Text className="text-sm text-brand-ghost leading-5 mb-4">{hobby.description}</Text>

          <View className="flex-row gap-6">
            <View>
              <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-1">Cost/mo</Text>
              <Text className="text-base font-bold text-brand-dark">
                ${hobby.cost_min}–${hobby.cost_max}
              </Text>
            </View>
            <View>
              <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-1">Time/wk</Text>
              <Text className="text-base font-bold text-brand-dark">
                {hobby.time_min}–{hobby.time_max}h
              </Text>
            </View>
            <View>
              <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-2">Barrier</Text>
              <BarrierBar level={hobby.barrier_level} />
            </View>
          </View>
        </View>

        {/* Guide */}
        {guide && (
          <View className="px-5 pt-6">
            {guide.intro && (
              <Text className="text-sm text-brand-ghost leading-6 mb-6">{guide.intro}</Text>
            )}
            {guide.sections.map((section, i) => (
              <GuideSection key={i} title={section.title} body={section.body} />
            ))}

            {guide.cost_breakdown.length > 0 && (
              <View className="mb-6">
                <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-3">
                  Cost breakdown
                </Text>
                {guide.cost_breakdown.map((item, i) => (
                  <View
                    key={i}
                    className="flex-row items-center justify-between py-2.5 border-b border-brand-mist"
                  >
                    <View className="flex-1 mr-3">
                      <Text className="text-sm text-brand-dark font-medium">{item.item}</Text>
                      {item.note && (
                        <Text className="text-xs text-brand-ghost mt-0.5">{item.note}</Text>
                      )}
                    </View>
                    <Text className="text-sm font-bold text-brand-dark">
                      ${item.cost_aud}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* Venues */}
        {venues.length > 0 && (
          <View className="px-5 mb-6">
            <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-3">
              Local venues in Brisbane
            </Text>
            {venues.map((row, i) => (
              <VenueCard key={i} venue={row.venue} note={row.note} />
            ))}
          </View>
        )}

        {/* Affiliate links */}
        {affiliates.length > 0 && (
          <View className="px-5 mb-6">
            <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-3">
              Gear &amp; resources
            </Text>
            {affiliates.map((link, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => Linking.openURL(link.url)}
                className="flex-row items-center justify-between bg-white rounded-2xl p-4 mb-3"
                style={{ shadowColor: '#1A3C2E', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 2 }}
                activeOpacity={0.7}
              >
                <View className="flex-1 mr-3">
                  <Text className="text-sm font-semibold text-brand-dark">{link.label}</Text>
                  <Text className="text-xs text-brand-ghost mt-0.5" numberOfLines={1}>
                    {link.description}
                  </Text>
                </View>
                <ExternalLink size={16} color="#7F9E84" strokeWidth={1.75} />
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Resources from guide */}
        {guide && guide.resources.length > 0 && (
          <View className="px-5 mb-6">
            <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-3">Links</Text>
            {guide.resources.map((res, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => Linking.openURL(res.url)}
                className="flex-row items-center gap-2 py-2.5 border-b border-brand-mist"
                activeOpacity={0.7}
              >
                <ExternalLink size={14} color="#7F9E84" strokeWidth={1.75} />
                <Text className="text-sm text-brand-primary">{res.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Sticky save button */}
      <View className="px-5 py-4 bg-white border-t border-brand-mist">
        <TouchableOpacity
          onPress={isSaved ? undefined : handleSave}
          disabled={isSaved || saving}
          className={`rounded-2xl py-4 items-center justify-center ${
            isSaved ? 'bg-brand-light' : 'bg-brand-coral'
          }`}
          activeOpacity={0.8}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <View className="flex-row items-center gap-2">
              {isSaved ? (
                <BookmarkCheck size={18} color="#1A3C2E" strokeWidth={2} />
              ) : (
                <BookmarkPlus size={18} color="#FFFFFF" strokeWidth={2} />
              )}
              <Text
                className={`text-base font-extrabold tracking-wide ${
                  isSaved ? 'text-brand-primary' : 'text-white'
                }`}
              >
                {isSaved ? 'Saved to dashboard' : 'SAVE THIS HOBBY'}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
