export interface LineupArtist {
  id: string;
  side: 'left' | 'right';
  origin: string;
  name: string;
  tags: string[];
  tier?: 'headliner' | 'featured' | 'resident';
}

export interface TicketStage {
  label: string;
  price: string;
  note?: string;
}

export interface WhatsAppContact {
  display: string;
  url: string;
}

export interface BrandPlaceholder {
  prefix?: string;
  brandMain: string;
  brandAccent?: string;
  brandSub?: string;
  suffix?: string;
  /** Ruta opcional para cuando llegue el SVG definitivo en v1.1 / v2 */
  svgAsset?: string;
}

export interface EventoSoundSystemData {
  slug: string;
  edition: string;
  seo: {
    title: string;
    description: string;
    ogImage: string;
  };
  theme: {
    paperBg: string;
    burntOrange: string;
    forestDark: string;
    riverGreen: string;
    spruceTeal: string;
    creamLight: string;
  };
  assets: {
    mountains: string;
    soundSystemTower: string;
    soundSystemSpeakers: string;
    riverWater: string;
    riverMask: string;
    riverMaskOriginal: string;
    jaguar: string;
    titleGraphic: string;
    /** Texturas y efectos procedurales (SVG) reutilizables en otros eventos */
    fxPaper: string;
    fxRain: string;
    fxTopo: string;
  };
  headerPresenter: BrandPlaceholder;
  title: {
    fullText: string;
    orbLabel: string;
  };
  heroInfo: {
    location: {
      city: string;
      department: string;
    };
    date: {
      dayName: string;
      dayNumber: string;
      month: string;
    };
    session: {
      title: string;
      schedule: string;
    };
  };
  experience: {
    visuals: {
      heading: string;
      artist: string;
    };
    zones: {
      heading: string;
      items: Array<{
        label: string;
        highlight?: boolean;
      }>;
    };
  };
  lineup: {
    heading: string;
    artists: LineupArtist[];
  };
  footer: {
    venue: {
      heading: string;
      lines: string[];
    };
    amplifier: BrandPlaceholder;
    tickets: TicketStage[];
    infoLabel: string;
    contacts: WhatsAppContact[];
  };
}

export const cumbreRetumbeVol4: EventoSoundSystemData = {
  slug: 'cumbre-retumbe-vol-4',
  edition: 'VOL. 4',
  seo: {
    title: 'Cumbre Retumbe Vol. 4 — La Perla Soundsystem | Duitama, Boyacá',
    description:
      'Altibajo presenta Cumbre Retumbe Vol. 4. Bass Session de 8PM a 4AM en Sede Campestre Coomdexgan, Duitama, Boyacá. Amplifica: La Perla Soundsystem.',
    ogImage: '/assets/cumbre-vol4/titulo-cumbre-retumbe.webp',
  },
  theme: {
    paperBg: '#e2dfcc',
    burntOrange: '#d67a2a',
    forestDark: '#283c24',
    riverGreen: '#8fc7b0',
    spruceTeal: '#3b665d',
    creamLight: '#e6ead6',
  },
  assets: {
    mountains: '/assets/cumbre-vol4/montanas.webp',
    soundSystemTower: '/assets/cumbre-vol4/SoundSystem.svg',
    soundSystemSpeakers: '/assets/cumbre-vol4/SoundSystem-Bocinas.svg',
    riverWater: '/assets/cumbre-vol4/rio-agua.webp',
    riverMask: '/assets/cumbre-vol4/rio-mascara-clean.webp',
    riverMaskOriginal: '/assets/cumbre-vol4/rio-mascara.webp',
    jaguar: '/assets/cumbre-vol4/jaguar.webp',
    titleGraphic: '/assets/cumbre-vol4/titulo-cumbre-retumbe.webp',
    fxPaper: '/assets/cumbre-vol4/fx-papel.svg',
    fxRain: '/assets/cumbre-vol4/fx-lluvia.svg',
    fxTopo: '/assets/cumbre-vol4/fx-topografia.svg',
  },
  headerPresenter: {
    brandMain: 'ALTIBAJO',
    suffix: 'PRESENTA:',
    svgAsset: '/assets/cumbre-vol4/logo-altibajo.png',
  },
  title: {
    fullText: 'CUMBRE RETUMBE',
    orbLabel: 'VOL. 4',
  },
  heroInfo: {
    location: {
      city: 'DUITAMA',
      department: 'BOYACÁ',
    },
    date: {
      dayName: 'SÁBADO',
      dayNumber: '16',
      month: 'ENERO',
    },
    session: {
      title: 'BASS SESSION',
      schedule: '8PM - 4AM',
    },
  },
  experience: {
    visuals: {
      heading: 'VISUALES',
      artist: 'VJ MARGFOY',
    },
    zones: {
      heading: 'ZONAS DE:',
      items: [
        { label: 'COMIDAS' },
        { label: 'BEBIDAS' },
        { label: 'EMPRENDIMIENTOS' },
        { label: '420 FRIENDLY', highlight: true },
      ],
    },
  },
  lineup: {
    heading: 'LINEUP:',
    artists: [
      {
        id: 'richie-bones',
        side: 'left',
        origin: '[BOGOTÁ]',
        name: 'RICHIE BONES',
        tags: ['[EL GRAN LATIDO SOUNDSYSTEM]'],
        tier: 'headliner',
      },
      {
        id: 'bassassin',
        side: 'right',
        origin: '[BOGOTÁ]',
        name: 'BASSASSIN',
        tags: ['[INBASSION]', '[DNB]'],
        tier: 'headliner',
      },
      {
        id: 'lalibela-sounds',
        side: 'left',
        origin: '[DUITAMA]',
        name: 'LALIBELA SOUNDS',
        tags: ['[ROOTS - DUB - STEPPAS]'],
        tier: 'featured',
      },
      {
        id: 'bienestar-selectress',
        side: 'right',
        origin: '[PAIPA]',
        name: 'BIENESTAR SELECTRESS',
        tags: ['[DUB STEPPAS CUMBIA]'],
        tier: 'featured',
      },
      {
        id: 'error-loop',
        side: 'left',
        origin: '[DUITAMA]',
        name: 'ERROR LOOP',
        tags: ['[DNB]'],
        tier: 'resident',
      },
      {
        id: 'kacike',
        side: 'right',
        origin: '[DUITAMA]',
        name: 'KACIKE',
        tags: ['[DNB]'],
        tier: 'resident',
      },
    ],
  },
  footer: {
    venue: {
      heading: 'LUGAR',
      lines: ['SEDE CAMPESTRE', 'COOMDEXGAN'],
    },
    amplifier: {
      prefix: 'AMPLIFICA:',
      brandAccent: 'La',
      brandMain: 'PERLA',
      brandSub: 'SOUNDSYSTEM',
      svgAsset: '/assets/cumbre-vol4/logo-la-perla.svg',
    },
    tickets: [
      {
        label: 'PREVENTA:',
        price: '15K',
        note: '(30 boletas)',
      },
      {
        label: 'SEGUNDA ETAPA:',
        price: '25K',
        note: '(hasta el 15 de enero)',
      },
      {
        label: 'TAQUILLA:',
        price: '35K',
      },
    ],
    infoLabel: 'INFO.',
    contacts: [
      {
        display: '310 304 7953',
        url: 'https://wa.me/573103047953',
      },
      {
        display: '314 369 8040',
        url: 'https://wa.me/573143698040',
      },
    ],
  },
};
