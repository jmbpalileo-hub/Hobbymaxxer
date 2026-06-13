import { useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'nativewind';
import {
  TreePine, Palette, Music, ChefHat, Cpu, Heart,
  type LucideIcon,
} from 'lucide-react-native';
import { useAuthStore } from '../../stores/authStore';
import { useHobbyStore } from '../../stores/hobbyStore';
import HobbyCard from '../../components/hobby/HobbyCard';
import HobbyFilter from '../../components/hobby/HobbyFilter';

cssInterop(SafeAreaView, { className: 'style' });

const ICON_MAP: Record<string, LucideIcon> = {
  TreePine, Palette, Music, ChefHat, Cpu, Heart,
};

function CategoryIcon({ name, size, color }: { name: string; size: number; color: string }) {
  const Icon = ICON_MAP[name] ?? Heart;
  return <Icon size={size} color={color} strokeWidth={1.75} />;
}

export default function DiscoverScreen() {
  const { profile } = useAuthStore();
  const {
    hobbies,
    categories,
    savedHobbies,
    sortBy,
    loading,
    fetchHobbies,
    fetchCategories,
    fetchSavedHobbies,
    setSortBy,
    saveHobby,
  } = useHobbyStore();

  useEffect(() => {
    fetchCategories();
    fetchHobbies();
    if (profile?.id) fetchSavedHobbies(profile.id);
  }, []);

  const firstName = profile?.display_name?.split(' ')[0] ?? 'there';
  const savedIds = new Set(savedHobbies.map((sh) => sh.hobby_id));
  const continueHobbies = savedHobbies.filter((sh) => sh.status !== 'active' && sh.hobby).slice(0, 3);
  const topPicks = hobbies.slice(0, 6);

  function handleSave(hobbyId: string) {
    if (profile?.id) saveHobby(profile.id, hobbyId);
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-page">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View className="px-5 pt-7 pb-5">
          <Text className="text-3xl font-extrabold text-brand-dark tracking-tight leading-tight">
            Hey, {firstName}.
          </Text>
          <Text className="text-base text-brand-ghost mt-1">
            What are you exploring today?
          </Text>
        </View>

        {/* Categories */}
        <View className="mb-7">
          <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase px-5 mb-3">
            Browse by category
          </Text>
          {categories.length === 0 ? (
            <View className="px-5">
              <ActivityIndicator color="#1A3C2E" size="small" />
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
            >
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  className="items-center gap-2 w-16"
                  activeOpacity={0.7}
                >
                  <View
                    className="w-14 h-14 rounded-2xl items-center justify-center"
                    style={{ backgroundColor: cat.color + '18' }}
                  >
                    <CategoryIcon name={cat.icon} size={22} color={cat.color} />
                  </View>
                  <Text
                    className="text-xs text-brand-ghost font-medium text-center"
                    numberOfLines={2}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </View>

        {/* Continue where you left off */}
        {continueHobbies.length > 0 && (
          <View className="px-5 mb-7">
            <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase mb-3">
              Continue where you left off
            </Text>
            {continueHobbies.map((sh) =>
              sh.hobby ? <HobbyCard key={sh.id} hobby={sh.hobby} isSaved /> : null
            )}
          </View>
        )}

        {/* Top picks */}
        <View className="px-5">
          <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase">
            Top picks for Brisbane
          </Text>
          <HobbyFilter sortBy={sortBy} onSort={setSortBy} />

          {loading ? (
            <View className="py-16 items-center">
              <ActivityIndicator color="#1A3C2E" />
            </View>
          ) : topPicks.length === 0 ? (
            <View className="py-16 items-center gap-2">
              <Text className="text-brand-ghost text-sm text-center">
                No hobbies yet. Add some in Supabase to get started.
              </Text>
            </View>
          ) : (
            topPicks.map((hobby) => (
              <HobbyCard
                key={hobby.id}
                hobby={hobby}
                isSaved={savedIds.has(hobby.id)}
                onSave={savedIds.has(hobby.id) ? undefined : handleSave}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
