// constants/typography.ts
import { TextStyle } from 'react-native';

export const typography: Record<string, TextStyle> = {
  display: { fontSize: 32, fontWeight: '600', fontFamily: 'DMSans_600SemiBold' },
  h1:      { fontSize: 28, fontWeight: '600', fontFamily: 'DMSans_600SemiBold' },
  h2:      { fontSize: 22, fontWeight: '600', fontFamily: 'DMSans_600SemiBold' },
  h3:      { fontSize: 18, fontWeight: '600', fontFamily: 'DMSans_600SemiBold' },
  body:    { fontSize: 16, fontWeight: '400', fontFamily: 'DMSans_400Regular' },
  bodySm:  { fontSize: 14, fontWeight: '400', fontFamily: 'DMSans_400Regular' },
  label:   { fontSize: 14, fontWeight: '500', fontFamily: 'DMSans_500Medium' },
  caption: { fontSize: 12, fontWeight: '400', fontFamily: 'DMSans_400Regular' },
  overline:{ fontSize: 11, fontWeight: '500', fontFamily: 'DMSans_500Medium', letterSpacing: 1.2, textTransform: 'uppercase' },
};
