import PostHog from 'posthog-react-native';

const key = process.env.EXPO_PUBLIC_POSTHOG_KEY;

const client =
  key && key !== 'your_posthog_key'
    ? new PostHog(key, { host: 'https://us.posthog.com' })
    : null;

export function capture(event: string, properties?: Record<string, string | number | boolean | null>) {
  client?.capture(event, properties);
}
