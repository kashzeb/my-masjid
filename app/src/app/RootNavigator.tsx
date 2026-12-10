import { View, StyleSheet } from 'react-native';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NavigationContainer, StackActions, type NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { theme } from '@/constants/theme';
import Icon, { type IconName } from '@/components/Icon';
import { fontFor } from '@/components/Text';
import { tapHaptic } from '@/utils/haptics';
import { navigationRef } from './navigationRef';

import HomeScreen from '@/features/public/home/HomeScreen';
import AnnouncementsScreen from '@/features/public/announcements/AnnouncementsScreen';
import SettingsScreen from '@/features/public/settings/SettingsScreen';
import LoginScreen from '@/features/admin/auth/LoginScreen';
import DashboardScreen from '@/features/admin/dashboard/DashboardScreen';
import EditTimetableScreen from '@/features/admin/timetable/EditTimetableScreen';
import AnnouncementListScreen from '@/features/admin/announcements/AnnouncementListScreen';
import AnnouncementFormScreen from '@/features/admin/announcements/AnnouncementFormScreen';
import UmrahNavigator, { type UmrahStackParamList } from '@/features/umrah/UmrahNavigator';

// The admin flow now lives INSIDE the Settings tab as its own nested stack,
// rather than as a sibling of the tab bar at the root. This is what keeps
// the bottom tab bar visible and tappable at any depth in the admin flow
// (Home/Announcements always one tap away) - per feedback, the original
// "admin screens pushed on the root stack" design (Navigation Flow §1)
// hid the tab bar the moment you left Settings, which wasn't the intent.
export type SettingsStackParamList = {
  SettingsHome: undefined;
  Login: undefined;
  Dashboard: undefined;
  EditTimetable: undefined;
  AnnouncementList: undefined;
  AnnouncementForm: { announcementId?: string } | undefined;
};

const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

function SettingsStackNavigator() {
  return (
    <SettingsStack.Navigator
      screenOptions={{
        animation: 'slide_from_right',
        headerShadowVisible: false,
        headerStyle: { backgroundColor: theme.colors.surfacePage },
        headerTintColor: theme.colors.textPrimary,
        headerTitleStyle: { fontFamily: fontFor('700'), fontSize: 17 },
        contentStyle: { backgroundColor: theme.colors.surfacePage },
      }}
    >
      <SettingsStack.Screen name="SettingsHome" component={SettingsScreen} options={{ headerShown: false }} />
      <SettingsStack.Screen name="Login" component={LoginScreen} options={{ title: 'Admin login' }} />
      <SettingsStack.Screen name="Dashboard" component={DashboardScreen} />
      <SettingsStack.Screen name="EditTimetable" component={EditTimetableScreen} options={{ title: 'Edit timings' }} />
      <SettingsStack.Screen name="AnnouncementList" component={AnnouncementListScreen} options={{ title: 'Announcements' }} />
      <SettingsStack.Screen name="AnnouncementForm" component={AnnouncementFormScreen} options={{ title: 'Announcement' }} />
    </SettingsStack.Navigator>
  );
}

// Public tab bar — Navigation Flow §2. Exactly 3 tabs, every core feature
// one tap away - now including everything nested inside Settings.
export type PublicTabParamList = {
  Home: undefined;
  Announcements: undefined;
  Umrah: NavigatorScreenParams<UmrahStackParamList> | undefined;
  Settings: NavigatorScreenParams<SettingsStackParamList> | undefined;
};

const Tab = createBottomTabNavigator<PublicTabParamList>();

const TAB_ICONS: Record<Exclude<keyof PublicTabParamList, 'Umrah'>, { active: IconName; inactive: IconName }> = {
  Home: { active: 'home-variant', inactive: 'home-variant-outline' },
  Announcements: { active: 'bullhorn', inactive: 'bullhorn-outline' },
  Settings: { active: 'cog', inactive: 'cog-outline' },
};

// Active tab gets a soft green pill behind its icon.
function TabIcon({ name, focused, color }: { name: keyof PublicTabParamList; focused: boolean; color: string }) {
  return (
    <View style={[tabStyles.pill, focused && tabStyles.pillActive]}>
      {name === 'Umrah' ? (
        <FontAwesome5 name="kaaba" size={18} color={color} />
      ) : (
        <Icon name={focused ? TAB_ICONS[name].active : TAB_ICONS[name].inactive} size={22} color={color} />
      )}
    </View>
  );
}

const tabStyles = StyleSheet.create({
  pill: { width: 56, height: 30, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  pillActive: { backgroundColor: theme.colors.prayerSubtle },
});

function PublicTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenListeners={{ tabPress: () => tapHaptic() }}
      screenOptions={({ route }) => ({
        headerShown: false,
        animation: 'fade',
        tabBarActiveTintColor: theme.colors.prayerSubtleText,
        tabBarInactiveTintColor: theme.colors.textTertiary,
        tabBarLabelStyle: { fontFamily: fontFor('700'), fontSize: 11, marginTop: 4 },
        tabBarItemStyle: { height: 58 },
        tabBarStyle: {
          height: 70 + insets.bottom,
          paddingTop: 6,
          paddingBottom: insets.bottom + 6,
          backgroundColor: theme.colors.surface,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          elevation: 0,
        },
        tabBarIcon: ({ color, focused }) => <TabIcon name={route.name} focused={focused} color={color} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Announcements" component={AnnouncementsScreen} options={{ tabBarLabel: 'Updates' }} />
      <Tab.Screen name="Umrah" component={UmrahNavigator} />
      <Tab.Screen
        name="Settings"
        component={SettingsStackNavigator}
        listeners={({ navigation }) => ({
          // Leaving the Settings tab (another tab, "Go to Home" after a save,
          // or a notification tap) rewinds its stack to the Settings screen,
          // so coming back always lands on Settings - never on a half-finished
          // admin form. Tapping Settings while already inside it also returns
          // to the top (the tab navigator's built-in behaviour).
          blur: () => {
            const settingsState = navigation.getState().routes.find((r) => r.name === 'Settings')?.state;
            if (settingsState?.key && (settingsState.index ?? 0) > 0) {
              navigation.dispatch({ ...StackActions.popToTop(), target: settingsState.key });
            }
          },
        })}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer ref={navigationRef}>
      <PublicTabs />
    </NavigationContainer>
  );
}
