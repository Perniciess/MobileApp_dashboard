import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#FFFFFF',
        tabBarInactiveTintColor: '#FFFFFF',
        tabBarStyle: {
          backgroundColor: '#000000FF',
          borderTopWidth: 0,
          height: 70,
          position: 'absolute',
          bottom: 40,
          left: 40,
          right: 40,
          borderRadius: 20,
          paddingBottom: 30,
          paddingTop: 12,
          margin: 8
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginLeft: 8, 
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons 
              name='view-dashboard-outline'
              size={28} 
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="rooms"
        options={{
          title: 'Rooms',
          tabBarIcon: ({ color, focused }) => (
            <MaterialCommunityIcons 
              name='door'
              size={28} 
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="user"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color }) => (
            <FontAwesome 
              size={24} 
              name="user" 
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}