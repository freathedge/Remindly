// app/(tabs)/statistik.tsx
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect } from 'react-native-svg';
import { useReminderStore } from '../../store/useReminderStore';
import { useCompletionStore } from '../../store/useCompletionStore';
import { WeekDots } from '../../components/WeekDots';
import { berechneStreak, abschlussrate7Tage } from '../../lib/streak';
import { colors } from '../../constants/colors';
import { typography } from '../../constants/typography';
import { radius, shadow, spacing } from '../../constants/spacing';

export default function Statistik() {
  const allReminders = useReminderStore((s) => s.reminders);
  const reminders = allReminders.filter((r) => r.aktiv);
  const completions = useCompletionStore((s) => s.completions);

  const streak = berechneStreak(completions);

  // Set der erledigten Tage (YYYY-MM-DD) fuer WeekDots
  const erledigteTage = new Set(
    completions.map((c) => c.erledigtAm.split('T')[0])
  );

  // Abschlussraten pro Reminder
  const raten = reminders.map((r) => ({
    name: r.name,
    rate: abschlussrate7Tage(completions, r.id),
  }));

  const CHART_WIDTH = 300;
  const BAR_HEIGHT = 20;
  const BAR_GAP = 12;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[typography.h1, { color: colors.neutral900 }]}>Statistik</Text>

        {/* Streak */}
        <View style={[styles.card, shadow.md]}>
          <Text style={[typography.display, { color: colors.accent }]}>{streak}</Text>
          <Text style={[typography.bodySm, { color: colors.neutral500 }]}>Tage am Stueck</Text>
        </View>

        {/* Woche */}
        <View style={[styles.card, shadow.md]}>
          <Text style={[typography.overline, styles.overline, { color: colors.neutral500 }]}>
            DIESE WOCHE
          </Text>
          <WeekDots erledigt={erledigteTage} />
        </View>

        {/* Abschlussrate */}
        <View style={[styles.card, shadow.md]}>
          <Text style={[typography.overline, styles.overline, { color: colors.neutral500 }]}>
            ABSCHLUSSRATE (7 TAGE)
          </Text>
          {raten.length === 0 && (
            <Text style={[typography.bodySm, { color: colors.neutral400 }]}>
              Noch keine aktiven Erinnerungen.
            </Text>
          )}
          {raten.map((item, i) => (
            <View key={item.name} style={[styles.barRow, { marginTop: i === 0 ? 0 : BAR_GAP }]}>
              <Text style={[typography.bodySm, styles.barLabel, { color: colors.neutral700 }]}>
                {item.name}
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: spacing[2] }}>
                <Svg width={CHART_WIDTH - 80} height={BAR_HEIGHT}>
                  <Rect
                    x={0}
                    y={0}
                    width={CHART_WIDTH - 80}
                    height={BAR_HEIGHT}
                    rx={BAR_HEIGHT / 2}
                    fill={colors.neutral200}
                  />
                  <Rect
                    x={0}
                    y={0}
                    width={Math.max(BAR_HEIGHT, (CHART_WIDTH - 80) * item.rate)}
                    height={BAR_HEIGHT}
                    rx={BAR_HEIGHT / 2}
                    fill={colors.accent}
                  />
                </Svg>
                <Text style={[typography.label, { color: colors.accent, width: 40, textAlign: 'right' }]}>
                  {Math.round(item.rate * 100)}%
                </Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.neutral100 },
  content: { padding: spacing[5], gap: spacing[4], paddingBottom: spacing[10] },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    padding: spacing[5],
    alignItems: 'flex-start',
  },
  overline: { marginBottom: spacing[4] },
  barRow: { width: '100%' },
  barLabel: { marginBottom: spacing[1] },
});
