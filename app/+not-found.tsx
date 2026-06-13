import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { Colors } from '../constants/colors';

export default function NotFoundScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', color: Colors.neutral[800], marginBottom: 12 }}>
        Page not found
      </Text>
      <Link href="/(tabs)/" style={{ color: Colors.brand.primary, fontSize: 15 }}>
        Go home
      </Link>
    </View>
  );
}
