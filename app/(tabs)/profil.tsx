// app/(tabs)/profil.tsx
import { useState, useEffect } from 'react';
import { ScrollView, View, Text, Switch, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Bell, Palette, Shield, ChevronRight } from 'lucide-react-native';
import { useReminderStore } from '../../store/useReminderStore';
import { cancelReminder, scheduleReminder } from '../../lib/notifications';
import { useCompletionStore } from '../../store/useCompletionStore';
import { berechneStreak } from '../../lib/streak';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { radius, shadow, spacing } from '../../constants/spacing';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';

const PROFIL_KEY = 'remindly-profil';

export default function Profil() {
  const allReminders = useReminderStore((s) => s.reminders);
  const reminders = allReminders.filter((r) => r.aktiv);
  const completions = useCompletionStore((s) => s.completions);

  const [name, setName] = useState('');
  const [benachrichtigungen, setBenachrichtigungen] = useState(true);
  const [editingName, setEditingName] = useState(false);

  const streak = berechneStreak(completions);
  const gesamtrate = completions.length > 0
    ? Math.round((completions.length / Math.max(reminders.length * 7, 1)) * 100)
    : 0;

  const initialen = name
    .split(' ')
    .map((w) => w[0]?.toUpperCase() ?? '')
    .slice(0, 2)
    .join('') || 'ME';

  useEffect(() => {
    AsyncStorage.getItem(PROFIL_KEY).then((v) => {
      if (v) {
        const data = JSON.parse(v);
        setName(data.name ?? '');
        setBenachrichtigungen(data.benachrichtigungenAktiv ?? true);
      }
    });
  }, []);

  const saveProfil = async (newName: string, newBenachrichtigungen: boolean) => {
    await AsyncStorage.setItem(
      PROFIL_KEY,
      JSON.stringify({ name: newName, benachrichtigungenAktiv: newBenachrichtigungen })
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[typography.h1, { color: colors.neutral900 }]}>Profil</Text>

        {/* Avatar + Name */}
        <View style={[styles.card, shadow.md, styles.profilCard]}>
          <View style={styles.avatar}>
            <Text style={[typography.h2, { color: '#FFFFFF' }]}>{initialen}</Text>
          </View>
          {editingName ? (
            <View style={styles.nameEdit}>
              <Input
                value={name}
                onChangeText={setName}
                placeholder="Dein Name"
                style={{ flex: 1 }}
              />
              <Button
                label="OK"
                size="sm"
                onPress={() => { setEditingName(false); saveProfil(name, benachrichtigungen); }}
              />
            </View>
          ) : (
            <TouchableOpacity onPress={() => setEditingName(true)}>
              <Text style={[typography.h2, { color: colors.neutral900 }]}>
                {name || 'Name eingeben'}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Stats */}
        <View style={[styles.card, shadow.md, styles.statsRow]}>
          <View style={styles.statItem}>
            <Text style={[typography.display, { color: colors.accent }]}>{streak}</Text>
            <Text style={[typography.caption, { color: colors.neutral500 }]}>Streak</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={[typography.display, { color: colors.accent }]}>{reminders.length}</Text>
            <Text style={[typography.caption, { color: colors.neutral500 }]}>Aktiv</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={[typography.display, { color: colors.accent }]}>{gesamtrate}%</Text>
            <Text style={[typography.caption, { color: colors.neutral500 }]}>Rate</Text>
          </View>
        </View>

        {/* Einstellungen */}
        <Text style={[typography.overline, styles.overline, { color: colors.neutral500 }]}>
          EINSTELLUNGEN
        </Text>

        <View style={[styles.card, shadow.md]}>
          {/* Benachrichtigungen Toggle */}
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <Bell size={20} color={colors.neutral700} strokeWidth={2} />
              <View>
                <Text style={[typography.body, { color: colors.neutral900 }]}>Benachrichtigungen</Text>
                <Text style={[typography.caption, { color: colors.neutral500 }]}>
                  Push-Nachrichten {benachrichtigungen ? 'aktiv' : 'inaktiv'}
                </Text>
              </View>
            </View>
            <Switch
              value={benachrichtigungen}
              onValueChange={async (v) => {
                setBenachrichtigungen(v);
                saveProfil(name, v);
                // Enable or disable all notifications
                const allReminders = useReminderStore.getState().reminders;
                for (const r of allReminders) {
                  if (v) {
                    await scheduleReminder(r);
                  } else {
                    await cancelReminder(r.id);
                  }
                }
              }}
              trackColor={{ false: colors.neutral300, true: colors.accent }}
              thumbColor="#FFFFFF"
            />
          </View>

          <View style={styles.separator} />

          {/* Erscheinungsbild (v2 Placeholder) */}
          <TouchableOpacity style={styles.settingRow} disabled>
            <View style={styles.settingLeft}>
              <Palette size={20} color={colors.neutral400} strokeWidth={2} />
              <View>
                <Text style={[typography.body, { color: colors.neutral400 }]}>Erscheinungsbild</Text>
                <Text style={[typography.caption, { color: colors.neutral400 }]}>Kommt in v2</Text>
              </View>
            </View>
            <ChevronRight size={18} color={colors.neutral300} strokeWidth={2} />
          </TouchableOpacity>

          <View style={styles.separator} />

          {/* Datenschutz (v2 Placeholder) */}
          <TouchableOpacity style={styles.settingRow} disabled>
            <View style={styles.settingLeft}>
              <Shield size={20} color={colors.neutral400} strokeWidth={2} />
              <Text style={[typography.body, { color: colors.neutral400 }]}>Datenschutz</Text>
            </View>
            <ChevronRight size={18} color={colors.neutral300} strokeWidth={2} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.neutral100 },
  content: { padding: spacing[5], gap: spacing[4], paddingBottom: spacing[10] },
  card: { backgroundColor: '#FFFFFF', borderRadius: radius.lg, padding: spacing[5] },
  profilCard: { alignItems: 'center', gap: spacing[3] },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameEdit: { flexDirection: 'row', gap: spacing[2], alignItems: 'center', width: '100%' },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center' },
  statItem: { alignItems: 'center', gap: spacing[1] },
  divider: { width: 1, height: 40, backgroundColor: colors.neutral200 },
  overline: { marginTop: spacing[2] },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing[3],
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  separator: { height: 1, backgroundColor: colors.neutral200 },
});
