import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{ title: 'Uebersicht' }} />
      <Tabs.Screen name="erinnerungen" options={{ title: 'Erinnerungen' }} />
      <Tabs.Screen name="statistik" options={{ title: 'Statistik' }} />
      <Tabs.Screen name="profil" options={{ title: 'Profil' }} />
    </Tabs>
  );
}
