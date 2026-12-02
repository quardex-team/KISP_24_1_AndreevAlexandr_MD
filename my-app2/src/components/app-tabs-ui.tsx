import { Tabs, TabList, TabSlot, TabTrigger, type TabTriggerSlotProps } from 'expo-router/ui';
import { Pressable, StyleSheet, View } from 'react-native';
import { FaIcon, type FaIconName } from '@/components/fa-icon';
import { AppText as Text } from '@/components/app-text';

export default function AppTabsUi() {
  return <Tabs>
    <TabSlot style={styles.slot}/>
    <TabList asChild><View style={styles.bar}>
      <TabTrigger name="home" href="/" asChild><TabButton icon="home">Главная</TabButton></TabTrigger>
      <TabTrigger name="explore" href="/explore" asChild><TabButton icon="server">Сервера</TabButton></TabTrigger>
      <TabTrigger name="clock" href="/clock" asChild><TabButton icon="book">Этапы</TabButton></TabTrigger>
    </View></TabList>
  </Tabs>;
}

function TabButton({ icon, children, isFocused, ...props }: TabTriggerSlotProps & { icon: FaIconName }) {
  return <Pressable {...props} style={[styles.tab, isFocused && styles.active]}>
    <FaIcon name={icon} color={isFocused ? '#7e9dff' : '#838383'} size={14}/>
    <Text style={[styles.label, isFocused && styles.activeLabel]}>{children}</Text>
  </Pressable>;
}

const styles = StyleSheet.create({
  slot: { flex: 1 },
  bar: { position: 'absolute', bottom: 0, left: 0, right: 0, flexDirection: 'row', justifyContent: 'center', gap: 8, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 14, backgroundColor: '#111111', borderTopWidth: 1, borderColor: '#232323' },
  tab: { minWidth: 100, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 8 },
  active: { backgroundColor: '#232323' },
  label: { color: '#838383', fontSize: 11, fontWeight: '700' },
  activeLabel: { color: '#7e9dff' },
});
