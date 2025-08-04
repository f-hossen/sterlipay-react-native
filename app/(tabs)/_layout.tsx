import { Tabs } from 'expo-router';
import { Home, PieChart, Settings } from 'lucide-react-native';
import { Pressable } from 'react-native';
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarButton: (props) => (
          <Pressable {...(props as any)} android_ripple={{ color: 'transparent' }} />
        ),
        tabBarActiveTintColor: '#007C05',
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="spending"
        options={{
          title: 'Spending',
          tabBarIcon: ({ color, size }) => <PieChart size={size} color={color} />,
          headerShown: false,
        }}
      />

      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => <Settings size={size} color={color} />,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
