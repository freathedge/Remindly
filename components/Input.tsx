// components/Input.tsx
import { useState } from 'react';
import { TextInput, View, Text, StyleSheet, TextInputProps } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { radius, spacing } from '../constants/spacing';

type Props = TextInputProps & {
  label?: string;
  error?: string;
};

export function Input({ label, error, style, ...props }: Props) {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? colors.danger
    : focused
    ? colors.accent
    : colors.neutral300;

  return (
    <View style={style}>
      {label && (
        <Text style={[typography.label, styles.label, { color: colors.neutral700 }]}>
          {label}
        </Text>
      )}
      <TextInput
        {...props}
        onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        style={[
          styles.input,
          {
            borderColor,
            color: colors.neutral900,
            fontFamily: 'DMSans_400Regular',
            fontSize: 16,
          },
        ]}
        placeholderTextColor={colors.neutral400}
      />
      {error && (
        <Text style={[typography.caption, { color: colors.danger, marginTop: spacing[1] }]}>
          {error}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    marginBottom: spacing[1],
  },
  input: {
    height: 48,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: spacing[3],
    backgroundColor: '#FFFFFF',
  },
});
