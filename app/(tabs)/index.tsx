// app/(tabs)/index.tsx
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useReminderStore } from '../../store/useReminderStore';
import { useCompletionStore } from '../../store/useCompletionStore';
import { ReminderCard } from '../../components/ReminderCard';
import { ProgressRing } from '../../components/ProgressRing';
import { heuteErledigt } from '../../lib/streak';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { spacing } from '../../constants/spacing';
import { Reminder } from '../../types';

const getBegruessung = (): string => {
  const h = new Date().getHours();
  if (h < 12) return 'Guten Morgen';
  if (h < 18) return 'Guten Tag';
  return 'Guten Abend';
};

const istHeuteFaellig = (r: Reminder): boolean => {
  if (!r.aktiv) return false;
  const wochentag = (new Date().getDay() + 6) % 7; // 0=Mo
  if (r.haeufigkeit === 'taeglich') return true;
  if (r.haeufigkeit === 'angepasst') return true;
  if (r.haeufigkeit === 'woechentlich') return (r.wochentage ?? []).includes(wochentag);
  return false;
};

export default function Uebersicht() {
  const reminders = useReminderStore((s) => s.reminders);
  const { completions, addCompletion } = useCompletionStore();

  const heutigeFaellig = reminders.filter(istHeuteFaellig);
  const erledigtCount = heutigeFaellig.filter((r) => heuteErledigt(completions, r.id)).length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[typography.h1, { color: colors.neutral900 }]}>
          {getBegruessung()}
        </Text>
        <Text style={[typography.bodySm, styles.datum, { color: colors.neutral500 }]}>
          {new Date().toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'long' })}
        </Text>

        {/* Fortschrittsring */}
        <View style={styles.ringWrapper}>
          <ProgressRing erledigt={erledigtCount} gesamt={heutigeFaellig.length} size={140} />
          <Text style={[typography.bodySm, styles.ringLabel, { color: colors.neutral500 }]}>
            heute erledigt
          </Text>
        </View>

        {/* Reminder Liste */}
        <Text style={[typography.overline, styles.sectionTitle, { color: colors.neutral500 }]}>
          HEUTE
        </Text>

        {heutigeFaellig.length === 0 && (
          <Text style={[typography.body, { color: colors.neutral400, textAlign: 'center', marginTop: spacing[8] }]}>
            Noch keine Erinnerungen. Leg eine an!
          </Text>
        )}

        {heutigeFaellig.map((r) => (
          <ReminderCard
            key={r.id}
            reminder={r}
            erledigt={heuteErledigt(completions, r.id)}
            onCheck={() => {
              if (!heuteErledigt(completions, r.id)) {
                addCompletion(r.id);
              }
            }}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.neutral100 },
  scroll: { flex: 1 },
  content: { padding: spacing[5], paddingBottom: spacing[10] },
  datum: { marginTop: spacing[1], marginBottom: spacing[6] },
  ringWrapper: { alignItems: 'center', marginBottom: spacing[8] },
  ringLabel: { marginTop: spacing[2] },
  sectionTitle: { marginBottom: spacing[3] },
});
