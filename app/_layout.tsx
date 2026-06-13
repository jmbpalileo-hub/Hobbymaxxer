import '../global.css';
import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../stores/authStore';

export default function RootLayout() {
  const { session, profile, initialized, initialize } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    initialize().then((unsub) => {
      unsubscribe = unsub;
    });
    return () => unsubscribe?.();
  }, []);

  useEffect(() => {
    if (!initialized) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!session && !inAuthGroup) {
      router.replace('/(auth)/login');
    } else if (session && inAuthGroup) {
      if (!profile?.onboarding_complete) {
        router.replace('/(tabs)/quiz');
      } else {
        router.replace('/(tabs)/');
      }
    }
  }, [session, initialized, profile]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="hobby/[id]" options={{ headerShown: true, title: '' }} />
      <Stack.Screen name="venue/[id]" options={{ headerShown: true, title: '' }} />
      <Stack.Screen name="+not-found" />
    </Stack>
  );
}
