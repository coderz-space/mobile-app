import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MentorNavigator from './MentorNavigator';
import SettingsScreen from '../screens/SettingsScreen';
import CustomDrawerContent from '../components/molecules/CustomDrawerContent';
import { Colors } from '../theme';
import { Text } from 'react-native';

const Drawer = createDrawerNavigator();

export default function MentorDrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          backgroundColor: Colors.background,
          width: 280,
        },
        drawerActiveTintColor: Colors.primary,
        drawerInactiveTintColor: Colors.textSecondary,
        drawerLabelStyle: {
          fontSize: 14,
          fontWeight: '500',
        },
      }}
    >
      <Drawer.Screen
        name="MentorApp"
        component={MentorNavigator}
        options={{
          drawerLabel: 'Dashboard',
          drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📊</Text>,
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerLabel: 'Settings',
          drawerIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>⚙️</Text>,
        }}
      />
    </Drawer.Navigator>
  );
}