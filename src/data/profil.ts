// Alle persönlichen Texte (außer Projekte). Ersetze alles, was mit "TEXT:" beginnt.
export const profil = {
  name: 'Samuel',
  untertitel: 'TEXT: Ein Satz, was du machst',
  ueberMich: [
    'TEXT: Wer bist du und was interessiert dich? Nimm ein konkretes Beispiel.',
  ],
  ziele: [
    'TEXT: Wohin willst du und was treibt dich an?',
  ],
  wohnort: 'TEXT: Wohnort',
  // Leere Zeichenfolge = Eintrag wird nicht angezeigt
  email: '',
  github: '',
};

export const ausbildung = [
  {
    zeitraum: 'TEXT: von – bis',
    titel: 'HTL Saalfelden',
    details: 'TEXT: Abteilung und Schwerpunkte',
  },
  { zeitraum: 'TEXT: Zeitraum', titel: 'TEXT: Praktikum', details: 'TEXT: Aufgaben' },
  { zeitraum: 'TEXT: Jahr', titel: 'TEXT: Diplomarbeit', details: 'TEXT: Thema und dein Anteil' },
];

// link weglassen, wenn es keinen Nachweis gibt
export const zertifikate: { titel: string; jahr: string; link?: string }[] = [
  { titel: 'TEXT: Zertifikat oder Badge', jahr: 'TEXT: Jahr' },
];
