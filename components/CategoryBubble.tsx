// components/CategoryBubble.tsx
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Pill, Droplets, Dumbbell, Moon, Sunrise } from 'lucide-react-native';
import { Kategorie } from '../types';
import { colors } from '../constants/colors';
import { radius } from '../constants/spacing';

const ICONS: Record<Kategorie, React.FC<{ color: string; size: number; strokeWidth: number }>> = {
  medizin:    Pill,
  wasser:     Droplets,
  sport:      Dumbbell,
  meditation: Moon,
  schlaf:     Sunrise,
};

type Props = {
  kategorie: Kategorie;
  size?: number;
  selected?: boolean;
  onPress?: () => void;
};

export function CategoryBubble({ kategorie, size = 48, selected = false, onPress }: Props) {
  const bg = colors.kategorieColors[kategorie];
  const Icon = ICONS[kategorie];
  const iconSize = size * 0.45;

  const bubble = (
    <View
      style={[
        styles.bubble,
        {
          width: size,
          height: size,
          borderRadius: radius.lg,
          backgroundColor: selected ? bg : `${bg}22`, // 13% opacity when unselected
          borderWidth: selected ? 0 : 1.5,
          borderColor: selected ? 'transparent' : `${bg}55`,
        },
      ]}
    >
      <Icon color={selected ? '#FFFFFF' : bg} size={iconSize} strokeWidth={2} />
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.75}>
        {bubble}
      </TouchableOpacity>
    );
  }
  return bubble;
}

const styles = StyleSheet.create({
  bubble: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
