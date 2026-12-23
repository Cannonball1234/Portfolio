// Alle persönlichen Texte (außer Projekte). Ersetze alles, was mit "TEXT:" beginnt.
export const profil = {
  name: 'Samuel Haslinger',
  untertitel: 'Informatikschüler mit Fokus auf Softwareentwicklung, Cybersecurity und künstliche Intelligenz, der Systeme grundlegend verstehen möchte.',
  ueberMich: [
    'Zurzeit bin ich Schüler an der HTL Pongau im Zweig Informatik. Ich interessiere mich für die Bereiche Softwareentwicklung, Cybersecurity und künstliche Intelligenz. In meiner Freizeit lese ich gerne Fachbücher zu allerlei Themen, programmiere kleine Projekte und beschäftige mich mit neuen Technologien.',
  ],
  ziele: [
    'Die Welt der Informatik hat sich in den letzten Jahren stark verändert. Damit ich mich in der Zukunft gut aufstellen kann, möchte ich mich in den bereits genannten Bereichen vertiefen.',
  ],
  wohnort: 'Saalfelden am Steinernen Meer, Österreich',
  // Leere Zeichenfolge = Eintrag wird nicht angezeigt
  email: 'sami0808@gmx.net',
  github: 'https://github.com/Cannonball1234',
};

export const ausbildung = [
  {
    zeitraum: '2022 - 2027',
    titel: 'HTL Saalfelden/Pongau',
    details: 'Schwerpunkt Informatik mit der Matura als Abschluss.',
  },
  { zeitraum: '7 Wochen', titel: 'Praktikum bei Schwarz Works GmbH', details: 'Entwicklung von Webanwendungen inklusive Deployment über eine CI/CD-Pipeline und Verwendung von nginx als HTTP-Server.' },
  { zeitraum: '2026-2027', titel: 'Diplomarbeit: Indoor Navigation App', details: 'Entwicklung einer mobilen Anwendung zur Modernisierung von Museen mit BLE-Beacons. Meine Arbeit konzentriert sich auf die Implementierung und Testung des User-Frontends und dem Guide-Algorithmus.' },
];

export const zertifikate: { titel: string; jahr: string; link?: string }[] = [
  {
    titel: 'Cisco CCNA: Introduction to Cybersecurity',
    jahr: '2025',
    link: '/certificates/zertifikate_netacad1_2025.pdf',
  },
  {
    titel: 'Cisco CCNA: Introduction to IoT',
    jahr: '2025',
    link: '/certificates/zertifikate_netacad2_2025.pdf',
  },
  {
    titel: 'enisa AR-in-a-Box',
    jahr: '2025',
    link: '/certificates/zertifikate_enisa_2025.pdf',
  },
  {
    titel: 'SAP Competence Pass',
    jahr: '2025',
    link: '/certificates/zertifikate_SAP_2025.pdf',
  },
  
];
