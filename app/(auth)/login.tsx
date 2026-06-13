import { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { cssInterop } from 'nativewind';
import { signInWithGoogle } from '../../lib/auth';
import { useAuthStore } from '../../stores/authStore';

cssInterop(SafeAreaView, { className: 'style' });

export default function LoginScreen() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setMockUser = useAuthStore((s) => s.setMockUser);

  async function handleGoogleSignIn() {
    setLoading(true);
    setError(null);
    const { error: authError } = await signInWithGoogle();
    if (authError) setError(authError);
    setLoading(false);
  }

  return (
    <SafeAreaView className="flex-1 bg-brand-page">
      {/* Forest green hero panel */}
      <View className="bg-brand-primary px-8 pt-16 pb-14 items-start">
        {/* Wordmark */}
        <View className="flex-row items-center gap-3 mb-6">
          <View className="w-9 h-9 rounded-xl bg-brand-coral items-center justify-center">
            <View className="w-4 h-4 rounded-full border-2 border-white" />
          </View>
          <Text className="text-lg font-bold text-white tracking-tight">hobbymaxxer</Text>
        </View>

        <Text className="text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
          Find your next{'\n'}obsession.
        </Text>
        <Text className="text-base text-brand-light leading-relaxed opacity-80">
          Personalised hobby discovery{'\n'}for Brisbane.
        </Text>
      </View>

      {/* Sign in panel */}
      <View className="flex-1 px-8 pt-10">
        {error && (
          <View className="bg-status-dangerBg rounded-xl p-3 mb-5 border border-status-danger border-opacity-20">
            <Text className="text-status-danger text-sm">{error}</Text>
          </View>
        )}

        <TouchableOpacity
          onPress={handleGoogleSignIn}
          disabled={loading}
          className="bg-brand-coral rounded-2xl py-4 px-6 items-center mb-4"
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text className="text-base font-bold text-white tracking-wide">
              Continue with Google
            </Text>
          )}
        </TouchableOpacity>

        <Text className="text-xs text-brand-ghost text-center leading-5">
          By continuing you agree to our Terms of Service{'\n'}and Privacy Policy.
        </Text>

        {__DEV__ && (
          <TouchableOpacity
            onPress={setMockUser}
            className="mt-10 py-3 rounded-xl border border-dashed border-brand-mist items-center"
            activeOpacity={0.7}
          >
            <Text className="text-xs font-semibold text-brand-ghost tracking-widest uppercase">
              Skip — Dev Only
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}
