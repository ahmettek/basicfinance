import { Tabs } from 'expo-router';
import { FloatingTabBar } from '@/components/floating-tab-bar';

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="panel"
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="panel" options={{ title: 'Panel' }} />
      <Tabs.Screen name="islemler" options={{ title: 'İşlemler' }} />
      <Tabs.Screen name="piyasalar" options={{ title: 'Piyasalar' }} />
      <Tabs.Screen name="profil" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
