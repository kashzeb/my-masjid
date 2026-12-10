import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { theme } from '@/constants/theme';
import { fontFor } from '@/components/Text';
import UmrahHomeScreen from './UmrahHomeScreen';
import UmrahSectionScreen from './UmrahSectionScreen';
import UmrahTrackerScreen from './UmrahTrackerScreen';
import UmrahDuasScreen from './UmrahDuasScreen';

export type UmrahStackParamList = {
  UmrahHome: undefined;
  UmrahSection: { sectionId: string };
  UmrahTracker: { kind: 'tawaf' | 'sai' };
  UmrahDuas: undefined;
};

const Stack = createNativeStackNavigator<UmrahStackParamList>();

// The Umrah guide's own stack inside its tab. Unlike Settings, it keeps your
// place when you switch tabs, so you come back to the step you were reading.
export default function UmrahNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        animation: 'slide_from_right',
        headerShadowVisible: false,
        headerStyle: { backgroundColor: theme.colors.surfacePage },
        headerTintColor: theme.colors.textPrimary,
        headerTitleStyle: { fontFamily: fontFor('700'), fontSize: 17 },
        contentStyle: { backgroundColor: theme.colors.surfacePage },
      }}
    >
      <Stack.Screen name="UmrahHome" component={UmrahHomeScreen} options={{ headerShown: false }} />
      <Stack.Screen name="UmrahSection" component={UmrahSectionScreen} />
      <Stack.Screen name="UmrahTracker" component={UmrahTrackerScreen} />
      <Stack.Screen name="UmrahDuas" component={UmrahDuasScreen} options={{ title: "Collection of Du'as" }} />
    </Stack.Navigator>
  );
}
