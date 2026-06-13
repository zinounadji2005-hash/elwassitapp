import React, { useEffect } from 'react';
import { View, StatusBar, Platform, I18nManager } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import SplashScreen from 'react-native-splash-screen';

import { COLORS } from './theme/colors';
import { createNotificationChannel, requestNotificationPermission } from './services/notifications';
import QuickActionsFAB from './components/QuickActionsFAB';

import HomeScreen from './screens/HomeScreen';
import SearchPropertiesScreen from './screens/SearchPropertiesScreen';
import SearchServicesScreen from './screens/SearchServicesScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import AccountScreen from './screens/AccountScreen';

if (!I18nManager.isRTL) {
  I18nManager.forceRTL(true);
}

const Tab = createBottomTabNavigator();

const NavTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.bg,
    card: COLORS.tabBar,
    text: '#2C3E50',
    border: '#E8E8E8',
  },
};

const ICONS = {
  Home: { active: 'home', inactive: 'home-outline' },
  Properties: { active: 'office-building', inactive: 'office-building-outline' },
  Services: { active: 'tools', inactive: 'wrench-outline' },
  Favorites: { active: 'heart', inactive: 'heart-outline' },
  Account: { active: 'account-circle', inactive: 'account-circle-outline' },
};

export default function App() {
  useEffect(() => {
    SplashScreen.hide();
    (async () => {
      await requestNotificationPermission();
      await createNotificationChannel();
    })();
  }, []);

  return (
    <NavigationContainer theme={NavTheme}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={{ flex: 1 }}>
        <Tab.Navigator
          initialRouteName="Home"
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: COLORS.tabBar,
              borderTopColor: '#E8E8E8',
              borderTopWidth: 1,
              height: Platform.OS === 'ios' ? 85 : 65,
              paddingBottom: Platform.OS === 'ios' ? 25 : 10,
              paddingTop: 8,
              elevation: 10,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -3 },
              shadowOpacity: 0.08,
              shadowRadius: 6,
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.inactive,
            tabBarLabelStyle: {
              fontSize: 11,
              fontWeight: '600',
              marginTop: 2,
            },
            tabBarIcon: ({ color, size, focused }) => {
              const set = ICONS[route.name] || ICONS.Home;
              return <Icon name={focused ? set.active : set.inactive} size={26} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'الرئيسية' }} />
          <Tab.Screen name="Properties" component={SearchPropertiesScreen} options={{ tabBarLabel: 'العقارات' }} />
          <Tab.Screen name="Services" component={SearchServicesScreen} options={{ tabBarLabel: 'الخدمات' }} />
          <Tab.Screen name="Favorites" component={FavoritesScreen} options={{ tabBarLabel: 'المفضلة' }} />
          <Tab.Screen name="Account" component={AccountScreen} options={{ tabBarLabel: 'حسابي' }} />
        </Tab.Navigator>
        <QuickActionsFAB />
      </View>
    </NavigationContainer>
  );
}
