// types/index.ts

export type Kategorie = 'medizin' | 'wasser' | 'sport' | 'meditation' | 'schlaf';
export type Haeufigkeit = 'taeglich' | 'woechentlich' | 'angepasst';

export type Reminder = {
  id: string;
  name: string;
  kategorie: Kategorie;
  haeufigkeit: Haeufigkeit;
  zeit?: string;            // "HH:MM" -- fuer taeglich & woechentlich
  wochentage?: number[];    // 0=So,1=Mo,...,6=Sa -- fuer woechentlich
  intervallStunden?: number;// z.B. 2 -- fuer angepasst
  aktiv: boolean;
  erstelltAm: string;       // ISO string
};

export type Completion = {
  id: string;
  reminderId: string;
  erledigtAm: string;       // ISO timestamp
};

export type ProfilDaten = {
  name: string;
  benachrichtigungenAktiv: boolean;
};
