// components/ReminderCard.tsx
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withTiming, withSpring } from 'react-native-reanimated';
import { Check } from 'lucide-react-native';
import { Reminder } from '../types';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { radius, shadow, spacing } from '../constants/spacing';
import { CategoryBubble } from './CategoryBubble';

type Props = {
  reminder: Reminder;
  erledigt: boolean;
  onCheck: () => void;
};

const haeufigkeitLabel = (r: Reminder): string => {
  if (r.haeufigkeit === 'taeglich') return `${r.zeit ?? '08:00'} · taeglich`;
  if (r.haeufigkeit === 'woechentlich') return `${r.zeit ?? '08:00'} · woechentlich`;
  return `alle ${r.intervallStunden ?? 2} Std.`;
};

const chipLabel = (r: Reminder): string => {
  if (r.haeufigkeit === 'taeglich') return 'taeglich';
  if (r.haeufigkeit === 'woechentlich') return 'woechentlich';
  return `alle ${r.intervallStunden ?? 2} Std.`;
};

export function ReminderCard({ reminder, erledigt, onCheck }: Props) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: withTiming(erledigt ? 0.6 : 1, { duration: 200 }),
  }));

  const handleCheck = () => {
    scale.value = withSequence(
      withTiming(1.15, { duration: 60 }),
      withSpring(1, { damping: 10 })
    );
    onCheck();
  };

  return (
    <Animated.View style={[styles.card, shadow.md, animatedStyle]}>
      <CategoryBubble kategorie={reminder.kategorie} size={44} />

      <View style={styles.info}>
        <Text
          style={[
            typography.h3,
            { color: colors.neutral900, textDecorationLine: erledigt ? 'line-through' : 'none' },
          ]}
        >
          {reminder.name}
        </Text>
        <View style={styles.row}>
          <Text style={[typography.bodySm, { color: colors.neutral500 }]}>
            {haeufigkeitLabel(reminder)}
          </Text>
          <View style={styles.chip}>
            <Text style={[typography.caption, { color: colors.accent }]}>{chipLabel(reminder)}</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity
        onPress={handleCheck}
        activeOpacity={0.8}
        style={[
          styles.checkBtn,
          erledigt && { backgroundColor: colors.accent, borderColor: colors.accent },
        ]}
      >
        {erledigt && <Check size={16} color="#FFFFFF" strokeWidth={2.5} />}
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: radius.lg,
    padding: spacing[4],
    gap: spacing[3],
    marginBottom: spacing[3],
  },
  info: {
    flex: 1,
    gap: spacing[1],
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  chip: {
    backgroundColor: colors.accentSubtle,
    borderRadius: radius.full,
    paddingHorizontal: spacing[2],
    paddingVertical: 2,
  },
  checkBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.neutral300,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
