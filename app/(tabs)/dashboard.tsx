import { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'nativewind';
import { router } from 'expo-router';
import { LogOut } from 'lucide-react-native';
import { supabase, isPlaceholder } from '../../lib/supabase';
import { useAuthStore } from '../../stores/authStore';
import { useHobbyStore } from '../../stores/hobbyStore';
import { MOCK_BADGES } from '../../constants/mockData';
import SavedHobbyCard from '../../components/dashboard/SavedHobbyCard';
import BadgeDisplay from '../../components/dashboard/BadgeDisplay';
import type { Badge, SavedHobby } from '../../types';

cssInterop(SafeAreaView, { className: 'style' });

type EarnedBadgeRow = { badge_id: string };

export default function DashboardScreen() {
  const { profile, signOut } = useAuthStore();
  const { savedHobbies, fetchSavedHobbies, updateHobbyStatus } = useHobbyStore();

  const [allBadges, setAllBadges] = useState<Badge[]>([]);
  const [earnedIds, setEarnedIds] = useState<Set<string>>(new Set());
  const [badgesLoading, setBadgesLoading] = useState(true);

  useEffect(() => {
    if (profile?.id) {
      fetchSavedHobbies(profile.id);
      loadBadges(profile.id);
    }
  }, [profile?.id]);

  async function loadBadges(userId: string) {
    setBadgesLoading(true);
    if (isPlaceholder) {
      setAllBadges(MOCK_BADGES);
      setEarnedIds(new Set());
      setBadgesLoading(false);
      return;
    }
    const [{ data: badges }, { data: earned }] = await Promise.all([
      supabase.from('badges').select('*').order('trigger_value', { ascending: true }),
      supabase.from('user_badges').select('badge_id').eq('user_id', userId),
    ]);
    setAllBadges((badges ?? []) as Badge[]);
    setEarnedIds(new Set((earned ?? []).map((r: EarnedBadgeRow) => r.badge_id)));
    setBadgesLoading(false);
  }

  async function handleStatusChange(savedHobbyId: string, status: SavedHobby['status']) {
    await updateHobbyStatus(savedHobbyId, status);
    if (profile?.id) fetchSavedHobbies(profile.id);
  }

  async function handleSignOut() {
    Alert.alert('Sign out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);
  }

  const displayName = profile?.display_name ?? 'Hobbymaxxer';
  const initials = displayName
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <SafeAreaView className="flex-1 bg-brand-page">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-5 pt-7 pb-6 flex-row items-center justify-between">
          <View className="flex-row items-center gap-4">
            {profile?.avatar_url ? (
              <Image
                source={{ uri: profile.avatar_url }}
                className="w-14 h-14 rounded-2xl bg-brand-mist"
              />
            ) : (
              <View className="w-14 h-14 rounded-2xl bg-brand-primary items-center justify-center">
                <Text className="text-white text-lg font-extrabold tracking-tight">{initials}</Text>
              </View>
            )}
            <View>
              <Text className="text-xl font-extrabold text-brand-dark tracking-tight">{displayName}</Text>
              <Text className="text-sm text-brand-ghost">
                {savedHobbies.length} {savedHobbies.length === 1 ? 'hobby' : 'hobbies'} saved
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={handleSignOut}
            className="w-10 h-10 rounded-full bg-white border border-brand-mist items-center justify-center"
            activeOpacity={0.7}
          >
            <LogOut size={16} color="#7F9E84" strokeWidth={1.75} />
          </TouchableOpacity>
        </View>

        {/* Badges */}
        <View className="mb-7">
          <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase px-5 mb-3">
            Badges
          </Text>
          {badgesLoading ? (
            <View className="px-5">
              <ActivityIndicator color="#1A3C2E" size="small" />
            </View>
          ) : allBadges.length === 0 ? (
            <Text className="px-5 text-sm text-brand-ghost">No badges yet.</Text>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 16 }}
            >
              {allBadges.map((badge) => (
                <BadgeDisplay key={badge.id} badge={badge} earned={earnedIds.has(badge.id)} />
              ))}
            </ScrollView>
          )}
        </View>

        {/* My Hobbies */}
        <View className="px-5">
          <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-3">
            My hobbies
          </Text>

          {savedHobbies.length === 0 ? (
            <View className="py-12 items-center gap-3">
              <Text className="text-brand-dark font-bold text-base">Nothing saved yet</Text>
              <Text className="text-brand-ghost text-sm text-center">
                Take the quiz or explore to get started.
              </Text>
              <View className="flex-row gap-3 mt-2">
                <TouchableOpacity
                  onPress={() => router.push('/(tabs)/quiz')}
                  className="bg-brand-coral rounded-xl px-5 py-2.5"
                  activeOpacity={0.8}
                >
                  <Text className="text-white text-sm font-bold">Take the quiz</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => router.push('/(tabs)/explore')}
                  className="bg-white border border-brand-mist rounded-xl px-5 py-2.5"
                  activeOpacity={0.8}
                >
                  <Text className="text-brand-primary text-sm font-bold">Explore</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            savedHobbies.map((sh) => (
              <SavedHobbyCard
                key={sh.id}
                savedHobby={sh}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
