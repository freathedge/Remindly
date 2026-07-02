// lib/__tests__/streak.test.ts
import { berechneStreak, heuteErledigt } from '../streak';
import { Completion } from '../../types';

const makeCompletion = (daysAgo: number, reminderId = 'r1'): Completion => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return { id: String(daysAgo), reminderId, erledigtAm: d.toISOString() };
};

describe('berechneStreak', () => {
  it('gibt 0 zurueck wenn keine Completions', () => {
    expect(berechneStreak([])).toBe(0);
  });

  it('gibt 1 zurueck wenn nur heute erledigt', () => {
    expect(berechneStreak([makeCompletion(0)])).toBe(1);
  });

  it('zaehlt aufeinanderfolgende Tage', () => {
    const completions = [makeCompletion(0), makeCompletion(1), makeCompletion(2)];
    expect(berechneStreak(completions)).toBe(3);
  });

  it('bricht bei Luecke ab', () => {
    const completions = [makeCompletion(0), makeCompletion(2)]; // Tag 1 fehlt
    expect(berechneStreak(completions)).toBe(1);
  });
});

describe('heuteErledigt', () => {
  it('gibt true wenn Completion von heute', () => {
    expect(heuteErledigt([makeCompletion(0)], 'r1')).toBe(true);
  });

  it('gibt false wenn Completion von gestern', () => {
    expect(heuteErledigt([makeCompletion(1)], 'r1')).toBe(false);
  });

  it('gibt false wenn keine Completion fuer diesen Reminder', () => {
    expect(heuteErledigt([makeCompletion(0, 'r2')], 'r1')).toBe(false);
  });
});
