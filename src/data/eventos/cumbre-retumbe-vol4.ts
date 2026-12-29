export interface LineupArtist {
  id: string;
  side: 'left' | 'right';
  origin: string;
  name: string;
  tags: string[];
  tier?: 'headliner' | 'featured' | 'resident';
  photo?: string;
  subtitle?: string;
  bio?: {
    es: string[];
    en: string[];
  };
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

export interface PaymentConfig {
  ctaLabel: string;
  methodLabel: string;
  activeStageName: string;
  activeStagePrice: number;
  activeStageNote?: string;
  accountNumber: string;
  accountDisplay: string;
  accountHolder: string;
  whatsappUrl: string;
  /** Ruta opcional para mostrar el QR de Nequi en el modal */
  qrImage?: string;
}

export interface AudioConfig {
  src: string;
  label: string;
  volume?: number;
}

export interface EventLogistics {
  /** Fecha/hora ISO con zona horaria (Colombia UTC-5) */
  startISO: string;
  endISO: string;
  venueName: string;
  locality: string;
  region: string;
  countryCode: string;
  mapsUrl: string;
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
  payment?: PaymentConfig;
  audio?: AudioConfig;
  logistics?: EventLogistics;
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
    fxPaper: '/assets/cumbre-vol4/fx-papel.webp',
    fxRain: '/assets/cumbre-vol4/fx-lluvia.svg',
    fxTopo: '/assets/cumbre-vol4/fx-topografia.webp',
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
        photo: '/assets/cumbre-vol4/artistas/Bassassin.webp',
        subtitle: 'Diego Bassura aka Bassassin',
        bio: {
          es: [
            'El viaje de Bassassin en la música electrónica arrancó con bases firmes en producción y mezcla, y desde ahí no ha parado de explorar y romper esquemas. Con una visión musical bien afilada y mucho criterio, empezó a abrir puertas en Colombia y luego afuera. Su sonido ya ha rodado por escenarios de Inglaterra, España, Croacia, Francia, Austria, Alemania, Brasil, México y Estados Unidos, manteniendo siempre una gran presencia en casa con fechas memorables en Bogotá, Medellín, Pereira, Santa Marta, Manizales, B/manga, Tunja e Ibagué.',
            'Ese recorrido lo ha llevado a pisar tarimas y festivales icónicos como Outlook Festival, Let it Roll (LiR), Bogotrax, Rock al Parque y Radikal Styles. En el camino ha compartido cabina con pesos pesados y verdaderas leyendas de la escena como Dr. Das de Asian Dub Foundation, además de una lista brutal de DJs que incluye a Congo Natty, Goldie, Dj Aphrodite, Dj Marky, London Electricity, Black Sun Empire, Phace, BTK, DLR, Nymfo, C4C, Diesel Boy, Gridlok, Prolix, Allied, Jade, Disphonia, Ulterior Motive, Survival, S.P.Y, MNDSCP, Serial Killaz, Run Tingz Cru, entre muchos otros.',
            'Como fundador y miembro activo del colectivo Inbassion Records y representante oficial en Colombia del sello español Melting-Pot Records, Bassassin va mucho más allá de pinchar tracks. Es parte del motor que empuja la cultura, ayuda al crecimiento de la escena y sigue inspirando a la nueva generación para que el movimiento siga sonando duro.',
          ],
          en: [
            'Bassassin’s journey in electronic music began with a solid foundation in production and mixing, and from there he hasn’t stopped exploring and breaking the mold. With a sharp musical vision and discerning taste, he began opening doors in Colombia and then abroad. His sound has already graced stages in England, Spain, Croatia, France, Austria, Germany, Brazil, Mexico, and the United States, while maintaining a strong presence at home with memorable shows in Bogotá, Medellín, Pereira, Santa Marta, Manizales, Bucaramanga, Tunja, and Ibagué.',
            'This journey has led him to perform at iconic festivals and venues such as Outlook Festival, Let it Roll (LiR), Bogotrax, Rock al Parque, and Radikal Styles. Along the way, he has shared the stage with heavyweights and true legends of the scene like Dr. Das from Asian Dub Foundation, as well as a killer roster of DJs including Congo Natty, Goldie, DJ Aphrodite, DJ Marky, London Electricity, Black Sun Empire, Phace, BTK, DLR, Nymfo, C4C, Diesel Boy, Gridlok, Prolix, Allied, Jade, Disphonia, Ulterior Motive, Survival, S.P.Y, MNDSCP, Serial Killaz, Run Tingz Cru, and many more.',
            'As founder and active member of the Inbassion Records collective and the official representative in Colombia for the Spanish label Melting-Pot Records, Bassassin goes far beyond simply spinning tracks. He is part of the driving force behind the culture, helping the scene grow and continuing to inspire the new generation to keep the movement going strong.',
          ],
        },
      },
      {
        id: 'lalibela-sounds',
        side: 'left',
        origin: '[DUITAMA]',
        name: 'LALIBELA SOUNDS',
        tags: ['[ROOTS - DUB - STEPPAS]'],
        tier: 'featured',
        photo: '/assets/cumbre-vol4/artistas/Lalibella.webp',
        bio: {
          es: [
            'Selector musical y fundador de La Perla Soundsystem, sistema de sonido artesanal hecho en Boyacá, apasionado por la cultura sound system y los sonidos profundos del reggae y el dub.',
            'En sus selecciones viaja desde el roots más consciente y espiritual hasta el bajo pesado del dub y el steppa, construyendo sesiones cargadas de energía, mensaje y vibración.',
            'Cada set se transforma en una experiencia inmersiva junto al soundsystem: sentir el bajo, conectar con la música y crear un viaje sonoro donde cada track tiene intención. Cada set conecta la selección con atmósferas y presión sonora para llevar a la audiencia a una experiencia auténtica de sound system culture.',
          ],
          en: [
            'Music selector and founder of La Perla Soundsystem, a handcrafted sound system built in Boyacá, driven by a deep passion for sound system culture and the heavy roots of reggae and dub.',
            'Across his selections he journeys from conscious, spiritual roots to the weighty sub-bass of dub and steppa, building sessions charged with energy, message, and vibration.',
            'Every set turns into an immersive experience alongside the sound system: feeling the bass, connecting with the music, and shaping a sonic journey where every track carries intention. Selection meets atmosphere and sound pressure to take the crowd through an authentic sound system culture experience.',
          ],
        },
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
  payment: {
    ctaLabel: 'COMPRAR BOLETA · 15K',
    methodLabel: 'NEQUI',
    activeStageName: 'PREVENTA',
    activeStagePrice: 15000,
    activeStageNote: '(30 boletas)',
    accountNumber: '3103047953',
    accountDisplay: '310 304 7953',
    accountHolder: 'David Sanchez',
    whatsappUrl: 'https://wa.me/573103047953',
  },
  logistics: {
    startISO: '2027-01-16T20:00:00-05:00',
    endISO: '2027-01-17T04:00:00-05:00',
    venueName: 'Sede Campestre Coomdexgan',
    locality: 'Duitama',
    region: 'Boyacá',
    countryCode: 'CO',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sede+Campestre+Coomdexgan+Duitama+Boyac%C3%A1',
  },
  audio: {
    src: '/assets/cumbre-vol4/audio-fondo.mp3',
    label: 'PONLE PLAY',
    volume: 0.45,
  },
};
