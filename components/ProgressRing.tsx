// components/ProgressRing.tsx
import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type Props = {
  erledigt: number;
  gesamt: number;
  size?: number;
};

export function ProgressRing({ erledigt, gesamt, size = 120 }: Props) {
  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = gesamt > 0 ? erledigt / gesamt : 0;

  const animatedDash = useSharedValue(circumference);

  useEffect(() => {
    animatedDash.value = withTiming(circumference * (1 - progress), {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: animatedDash.value,
  }));

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        {/* Hintergrund-Ring */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.neutral200}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Fortschritts-Ring */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.accent}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          animatedProps={animatedProps}
          strokeLinecap="round"
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      <View style={[styles.label, { width: size, height: size }]}>
        <Text style={[typography.display, { color: colors.neutral900 }]}>
          {erledigt}
        </Text>
        <Text style={[typography.caption, { color: colors.neutral500 }]}>
          von {gesamt}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
