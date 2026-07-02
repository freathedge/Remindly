// constants/colors.ts
// Farben konvertiert von oklch zu Hex fuer React Native
// Quelle: Remindly Design Guideline v1.0

export const colors = {
  // Akzentfarbe -- Salbeigruen (oklch 56% 0.135 155)
  accent: '#1E8C58',
  accentSubtle: '#DCF0E7',   // oklch 92.5% 0.04 155
  accentHover: '#176E44',    // oklch 51% 0.135 155

  // Semantische Farben
  danger: '#BE3A2E',         // oklch 54% 0.195 25
  dangerSubtle: '#FAE8E6',
  warning: '#C49017',        // oklch 70% 0.135 70
  warningSubtle: '#FBF3D9',
  success: '#1E8C58',        // = accent
  info: '#2473A8',           // oklch 58% 0.14 225
  infoSubtle: '#E0EFF8',

  // Warme Neutraltöne (Farbton 75)
  neutral100: '#FAF8F4',     // Hintergrund -- nie reines Weiss
  neutral200: '#F2EDE5',
  neutral300: '#E6DDD2',
  neutral400: '#CBBFB3',
  neutral500: '#A8A09A',
  neutral600: '#857D76',
  neutral700: '#635C55',
  neutral800: '#433D37',
  neutral900: '#272320',

  // Schatten -- warm getönt, nie rgba(0,0,0)
  shadowColor: '#3D2E1E',

  // Kategorie-Farben
  kategorieColors: {
    medizin: '#1E8C58',    // Salbeigruen
    wasser:  '#2473A8',    // Blau
    sport:   '#C47A1A',    // Orange
    meditation: '#7C5CB8', // Lila
    schlaf:  '#1A4A8C',    // Dunkelblau
  },
} as const;

export type ColorToken = typeof colors;
