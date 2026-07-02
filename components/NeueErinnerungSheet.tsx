// components/NeueErinnerungSheet.tsx
import { forwardRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import BottomSheet, { BottomSheetView, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Input } from './Input';
import { Button } from './Button';
import { CategoryBubble } from './CategoryBubble';
import { useReminderStore } from '../store/useReminderStore';
import { Kategorie, Haeufigkeit } from '../types';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { radius, spacing } from '../constants/spacing';

const KATEGORIEN: Kategorie[] = ['medizin', 'wasser', 'sport', 'meditation', 'schlaf'];
const HAEUFIGKEIT_LABELS: Record<Haeufigkeit, string> = {
  taeglich: 'Taeglich',
  woechentlich: 'Woechentl.',
  angepasst: 'Angepasst',
};
const WOCHENTAGE = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];

export const NeueErinnerungSheet = forwardRef<BottomSheet, { onClose: () => void }>(
  ({ onClose }, ref) => {
    const addReminder = useReminderStore((s) => s.addReminder);

    const [name, setName] = useState('');
    const [nameError, setNameError] = useState('');
    const [kategorie, setKategorie] = useState<Kategorie>('medizin');
    const [haeufigkeit, setHaeufigkeit] = useState<Haeufigkeit>('taeglich');
    const [zeit, setZeit] = useState(new Date());
    const [wochentage, setWochentage] = useState<number[]>([0, 1, 2, 3, 4]);
    const [intervall, setIntervall] = useState('2');
    const [loading, setLoading] = useState(false);

    const zeitString = `${String(zeit.getHours()).padStart(2, '0')}:${String(zeit.getMinutes()).padStart(2, '0')}`;

    const toggleWochentag = (i: number) => {
      setWochentage((prev) =>
        prev.includes(i) ? prev.filter((d) => d !== i) : [...prev, i]
      );
    };

    const reset = () => {
      setName(''); setNameError(''); setKategorie('medizin');
      setHaeufigkeit('taeglich'); setZeit(new Date());
      setWochentage([0, 1, 2, 3, 4]); setIntervall('2');
    };

    const handleSpeichern = async () => {
      if (!name.trim()) { setNameError('Bitte einen Namen eingeben.'); return; }
      if (haeufigkeit === 'woechentlich' && wochentage.length === 0) {
        return; // silently ignore — user must select at least one day
      }
      setLoading(true);
      await addReminder({
        name: name.trim(),
        kategorie,
        haeufigkeit,
        zeit: haeufigkeit !== 'angepasst' ? zeitString : undefined,
        wochentage: haeufigkeit === 'woechentlich' ? wochentage : undefined,
        intervallStunden: haeufigkeit === 'angepasst' ? Number(intervall) : undefined,
        aktiv: true,
      });
      setLoading(false);
      reset();
      onClose();
    };

    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={['80%']}
        enablePanDownToClose
        onClose={onClose}
        backgroundStyle={{ backgroundColor: colors.neutral100 }}
        handleIndicatorStyle={{ backgroundColor: colors.neutral400 }}
      >
        <BottomSheetView style={styles.container}>
          <Text style={[typography.h2, styles.titel, { color: colors.neutral900 }]}>
            Neue Erinnerung
          </Text>

          <BottomSheetScrollView showsVerticalScrollIndicator={false}>
            {/* Name */}
            <Input
              label="Name"
              placeholder="z.B. Wasser trinken"
              value={name}
              onChangeText={(t) => { setName(t); setNameError(''); }}
              error={nameError}
              style={styles.section}
            />

            {/* Kategorie */}
            <Text style={[typography.label, styles.sectionLabel, { color: colors.neutral700 }]}>
              Kategorie
            </Text>
            <View style={styles.kategorieRow}>
              {KATEGORIEN.map((k) => (
                <CategoryBubble
                  key={k}
                  kategorie={k}
                  selected={kategorie === k}
                  onPress={() => setKategorie(k)}
                />
              ))}
            </View>

            {/* Haeufigkeit */}
            <Text style={[typography.label, styles.sectionLabel, { color: colors.neutral700 }]}>
              Haeufigkeit
            </Text>
            <View style={styles.segmented}>
              {(Object.keys(HAEUFIGKEIT_LABELS) as Haeufigkeit[]).map((h) => (
                <TouchableOpacity
                  key={h}
                  onPress={() => setHaeufigkeit(h)}
                  style={[styles.segment, haeufigkeit === h && styles.segmentActive]}
                >
                  <Text
                    style={[
                      typography.label,
                      { color: haeufigkeit === h ? colors.accent : colors.neutral600 },
                    ]}
                  >
                    {HAEUFIGKEIT_LABELS[h]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Zeit-Picker (taeglich & woechentlich) */}
            {haeufigkeit !== 'angepasst' && (
              <View style={styles.section}>
                <Text style={[typography.label, styles.sectionLabel, { color: colors.neutral700 }]}>
                  Uhrzeit
                </Text>
                <View style={styles.spinnerWrapper}>
                  <DateTimePicker
                    value={zeit}
                    mode="time"
                    is24Hour
                    display="spinner"
                    onChange={(_, date) => date && setZeit(date)}
                    style={styles.spinner}
                    themeVariant="light"
                  />
                </View>
              </View>
            )}

            {/* Wochentage */}
            {haeufigkeit === 'woechentlich' && (
              <View style={styles.section}>
                <Text style={[typography.label, styles.sectionLabel, { color: colors.neutral700 }]}>
                  Wochentage
                </Text>
                <View style={styles.wochentageRow}>
                  {WOCHENTAGE.map((tag, i) => (
                    <TouchableOpacity
                      key={tag}
                      onPress={() => toggleWochentag(i)}
                      style={[
                        styles.wochentagBtn,
                        wochentage.includes(i) && { backgroundColor: colors.accent, borderColor: colors.accent },
                      ]}
                    >
                      <Text
                        style={[
                          typography.caption,
                          { color: wochentage.includes(i) ? '#FFF' : colors.neutral600 },
                        ]}
                      >
                        {tag}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Intervall */}
            {haeufigkeit === 'angepasst' && (
              <Input
                label="Alle wie viele Stunden?"
                placeholder="2"
                keyboardType="number-pad"
                value={intervall}
                onChangeText={setIntervall}
                style={styles.section}
              />
            )}

            <Button
              label="Speichern"
              onPress={handleSpeichern}
              size="lg"
              loading={loading}
              style={styles.speichernBtn}
            />
          </BottomSheetScrollView>
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: spacing[5], paddingTop: spacing[2] },
  titel: { marginBottom: spacing[5] },
  section: { marginBottom: spacing[5] },
  sectionLabel: { marginBottom: spacing[2] },
  kategorieRow: { flexDirection: 'row', gap: spacing[3], marginBottom: spacing[5] },
  segmented: {
    flexDirection: 'row',
    backgroundColor: colors.neutral200,
    borderRadius: radius.full,
    padding: 4,
    marginBottom: spacing[5],
  },
  segment: {
    flex: 1,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.full,
  },
  segmentActive: {
    backgroundColor: '#FFFFFF',
  },
  wochentageRow: { flexDirection: 'row', gap: spacing[2] },
  wochentagBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.neutral300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinnerWrapper: {
    height: 180,
    overflow: 'hidden',
    borderRadius: radius.md,
    backgroundColor: colors.neutral200,
  },
  spinner: { width: '100%' },
  speichernBtn: { marginTop: spacing[4], marginBottom: spacing[8] },
});
