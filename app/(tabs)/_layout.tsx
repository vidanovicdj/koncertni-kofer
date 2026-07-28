import { Tabs } from 'expo-router';
import React from 'react';
import { Image, StyleSheet } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';

export default function TabLayout() {

  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: styles.tabBar,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: () => (
            <Image
              source = {require("@/assets/images/home.png")}
              style = {styles.ikonica}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarIcon: () => (
            <Image 
              source={require("@/assets/images/add.png")}
              style = {styles.ikonica}
            />
          ),
          tabBarStyle: {
            backgroundColor: '#E7ECEF',
            height: 70,
            paddingBottom: 10,
            paddingTop: 10,
            borderTopWidth: 0,
          },
        }}
      />
      <Tabs.Screen
        name="collection"
        options={{
          tabBarIcon: () => (
            <Image 
              source={require("@/assets/images/collection.png")}
              style = {styles.ikonica}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#6096BA', 
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
    borderTopWidth: 0,
  },
  ikonica: {
    width: 28,
    height: 28,
    resizeMode: 'contain',
  },
});