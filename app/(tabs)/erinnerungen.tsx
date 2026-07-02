// app/(tabs)/erinnerungen.tsx
import { useRef, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Swipeable } from 'react-native-gesture-handler';
import BottomSheet from '@gorhom/bottom-sheet';
import { Plus, Trash2 } from 'lucide-react-native';
import { useReminderStore } from '../../store/useReminderStore';
import { useCompletionStore } from '../../store/useCompletionStore';
import { ReminderCard } from '../../components/ReminderCard';
import { NeueErinnerungSheet } from '../../components/NeueErinnerungSheet';
import { heuteErledigt } from '../../lib/streak';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { radius, shadow, spacing } from '../../constants/spacing';
import { Reminder } from '../../types';

export default function Erinnerungen() {
  const { reminders, deleteReminder } = useReminderStore();
  const { completions, addCompletion } = useCompletionStore();
  const sheetRef = useRef<BottomSheet>(null);

  const openSheet = useCallback(() => sheetRef.current?.expand(), []);
  const closeSheet = useCallback(() => sheetRef.current?.close(), []);

  const renderRight = (reminderId: string) => (
    <TouchableOpacity
      style={styles.deleteBtn}
      onPress={() => deleteReminder(reminderId)}
    >
      <Trash2 size={20} color="#FFFFFF" strokeWidth={2} />
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: Reminder }) => (
    <Swipeable renderRightActions={() => renderRight(item.id)}>
      <ReminderCard
        reminder={item}
        erledigt={heuteErledigt(completions, item.id)}
        onCheck={() => {
          if (!heuteErledigt(completions, item.id)) addCompletion(item.id);
        }}
      />
    </Swipeable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={[typography.h1, { color: colors.neutral900 }]}>Erinnerungen</Text>
      </View>

      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[typography.body, styles.empty, { color: colors.neutral400 }]}>
            Noch keine Erinnerungen.
          </Text>
        }
      />

      {/* FAB */}
      <TouchableOpacity style={[styles.fab, shadow.lg]} onPress={openSheet} activeOpacity={0.85}>
        <Plus size={24} color="#FFFFFF" strokeWidth={2} />
      </TouchableOpacity>

      <NeueErinnerungSheet ref={sheetRef} onClose={closeSheet} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.neutral100 },
  header: { paddingHorizontal: spacing[5], paddingTop: spacing[5], paddingBottom: spacing[3] },
  list: { paddingHorizontal: spacing[5], paddingBottom: 100 },
  empty: { textAlign: 'center', marginTop: spacing[16] },
  deleteBtn: {
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
    width: 72,
    borderRadius: radius.lg,
    marginBottom: spacing[3],
  },
  fab: {
    position: 'absolute',
    bottom: spacing[6],
    right: spacing[5],
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
