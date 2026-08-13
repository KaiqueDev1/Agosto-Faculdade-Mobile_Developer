import { Tabs } from 'expo-router';
import React from 'react';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2F54EB',
        tabBarInactiveTintColor: '#888',
        headerShown: false,
        tabBarStyle: {
          height: 80,
          paddingBottom: 10,
          paddingTop: 5,
        }
      }}>
      <Tabs.Screen
        name='home'
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color}) => (<Ionicons name='home' size={24} color={color} />),
        }}
      />

      
    </Tabs>
  );
}
