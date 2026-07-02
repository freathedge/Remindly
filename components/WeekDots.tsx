// components/WeekDots.tsx
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

const TAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

type Props = {
  /** Set von ISO-Datumsstrings (YYYY-MM-DD) an denen etwas erledigt wurde */
  erledigt: Set<string>;
};

const getDatumString = (daysAgo: number): string => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString().split('T')[0];
};

export function WeekDots({ erledigt }: Props) {
  // [0] = heute (So oder Mo je nach Tag), wir zeigen Mo-So der aktuellen Woche
  const heute = new Date();
  const wochentag = (heute.getDay() + 6) % 7; // 0=Mo, 6=So

  return (
    <View style={styles.row}>
      {TAGE.map((tag, i) => {
        const daysAgo = wochentag - i;
        const datum = getDatumString(daysAgo);
        const istErledigt = erledigt.has(datum);
        const istHeute = daysAgo === 0;
        const istZukunft = daysAgo < 0;

        return (
          <View key={tag} style={styles.item}>
            <Text style={[typography.caption, { color: colors.neutral500 }]}>{tag}</Text>
            <View
              style={[
                styles.dot,
                istErledigt && { backgroundColor: colors.accent },
                istHeute && !istErledigt && { borderColor: colors.accent, borderWidth: 2 },
                istZukunft && { backgroundColor: colors.neutral200 },
              ]}
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  item: {
    alignItems: 'center',
    gap: spacing[1],
  },
  dot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.neutral300,
  },
});
