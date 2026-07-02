// components/Button.tsx
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { radius } from '../constants/spacing';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type Props = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
};

const heights: Record<ButtonSize, number> = { sm: 36, md: 44, lg: 52 };
const paddingH: Record<ButtonSize, number> = { sm: 16, md: 20, lg: 24 };

export function Button({ label, onPress, variant = 'primary', size = 'md', loading = false, disabled = false, style }: Props) {
  const isDisabled = disabled || loading;

  const bgColor = {
    primary: colors.accent,
    secondary: colors.accentSubtle,
    ghost: 'transparent',
    danger: colors.danger,
  }[variant];

  const textColor = {
    primary: '#FFFFFF',
    secondary: colors.accent,
    ghost: colors.accent,
    danger: '#FFFFFF',
  }[variant];

  const borderColor = variant === 'ghost' ? colors.neutral300 : 'transparent';

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.75}
      style={[
        styles.base,
        {
          height: heights[size],
          paddingHorizontal: paddingH[size],
          backgroundColor: bgColor,
          borderColor,
          borderWidth: variant === 'ghost' ? 1.5 : 0,
          opacity: isDisabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Text style={[typography.label, { color: textColor }]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 44,
  },
});
