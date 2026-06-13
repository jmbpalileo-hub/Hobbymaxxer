import { useState, useMemo, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'nativewind';
import { Search, X } from 'lucide-react-native';
import { useHobbyStore } from '../../stores/hobbyStore';
import { useAuthStore } from '../../stores/authStore';
import HobbyCard from '../../components/hobby/HobbyCard';
import HobbyFilter from '../../components/hobby/HobbyFilter';

cssInterop(SafeAreaView, { className: 'style' });

export default function ExploreScreen() {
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

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  useEffect(() => {
    fetchCategories();
    fetchHobbies();
    if (profile?.id) fetchSavedHobbies(profile.id);
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return hobbies.filter((h) => {
      const matchesSearch = q === '' || h.name.toLowerCase().includes(q);
      const matchesCategory = selectedCategoryId === null || h.category_id === selectedCategoryId;
      return matchesSearch && matchesCategory;
    });
  }, [hobbies, searchQuery, selectedCategoryId]);

  const savedIds = new Set(savedHobbies.map((sh) => sh.hobby_id));

  function handleSave(hobbyId: string) {
    if (profile?.id) saveHobby(profile.id, hobbyId);
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-page">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View className="px-5 pt-7 pb-5">
          <Text className="text-3xl font-extrabold text-brand-dark tracking-tight">Explore</Text>
          <Text className="text-base text-brand-ghost mt-1">
            {hobbies.length > 0 ? `${hobbies.length} hobbies to discover` : 'All hobbies'}
          </Text>
        </View>

        {/* Search */}
        <View className="px-5 mb-4">
          <View className="flex-row items-center bg-white border border-brand-mist rounded-xl px-3 gap-2">
            <Search size={16} color="#7F9E84" strokeWidth={1.75} />
            <TextInput
              className="flex-1 py-3 text-sm text-brand-dark"
              placeholder="Search hobbies…"
              placeholderTextColor="#7F9E84"
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} activeOpacity={0.7}>
                <X size={14} color="#7F9E84" strokeWidth={2} />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Category chips */}
        <View className="mb-4">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
          >
            <TouchableOpacity
              onPress={() => setSelectedCategoryId(null)}
              className={`rounded-full px-4 py-2 border ${
                selectedCategoryId === null
                  ? 'bg-brand-primary border-brand-primary'
                  : 'bg-white border-brand-mist'
              }`}
              activeOpacity={0.7}
            >
              <Text
                className={`text-xs font-semibold tracking-wide ${
                  selectedCategoryId === null ? 'text-white' : 'text-brand-ghost'
                }`}
              >
                All
              </Text>
            </TouchableOpacity>
            {categories.map((cat) => {
              const active = selectedCategoryId === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  onPress={() => setSelectedCategoryId(active ? null : cat.id)}
                  className={`rounded-full px-4 py-2 border ${
                    active ? 'border-brand-primary' : 'bg-white border-brand-mist'
                  }`}
                  style={active ? { backgroundColor: cat.color } : undefined}
                  activeOpacity={0.7}
                >
                  <Text
                    className={`text-xs font-semibold tracking-wide ${
                      active ? 'text-white' : 'text-brand-ghost'
                    }`}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Sort + results */}
        <View className="px-5">
          <View className="flex-row items-center justify-between">
            <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase">
              {loading ? 'Loading…' : `${filtered.length} result${filtered.length !== 1 ? 's' : ''}`}
            </Text>
            <HobbyFilter sortBy={sortBy} onSort={setSortBy} />
          </View>

          {loading ? (
            <View className="py-16 items-center">
              <ActivityIndicator color="#1A3C2E" />
            </View>
          ) : filtered.length === 0 ? (
            <View className="py-16 items-center gap-2">
              <Text className="text-brand-dark font-bold text-base">No results</Text>
              <Text className="text-brand-ghost text-sm text-center">
                Try a different search or category.
              </Text>
              {(searchQuery || selectedCategoryId) && (
                <TouchableOpacity
                  onPress={() => { setSearchQuery(''); setSelectedCategoryId(null); }}
                  className="mt-2"
                  activeOpacity={0.7}
                >
                  <Text className="text-brand-primary text-sm font-bold">Clear filters</Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            filtered.map((hobby) => (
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
