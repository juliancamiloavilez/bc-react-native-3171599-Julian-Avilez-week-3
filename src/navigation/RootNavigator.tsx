import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import DetailScreen from '../screens/DetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

import {
  HomeStackParamList,
  RootTabParamList,
} from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

const Stack = createNativeStackNavigator<HomeStackParamList>();

function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{
          title: 'Arcade Machines',
        }}
      />

      <Stack.Screen
        name="HomeDetail"
        component={DetailScreen}
        options={{
          title: 'Arcade Detail',
        }}
      />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarActiveTintColor: '#61DAFB',

          tabBarIcon: ({ color, size }) => {
            let iconName: keyof typeof Ionicons.glyphMap =
              'home';

            if (route.name === 'Arcades') {
              iconName = 'game-controller';
            }

            if (route.name === 'Favorites') {
              iconName = 'heart';
            }

            return (
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },
        })}
      >
        <Tab.Screen
          name="Arcades"
          component={HomeStack}
          options={{
            headerShown: false,
          }}
        />

        <Tab.Screen
          name="Favorites"
          component={FavoritesScreen}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}