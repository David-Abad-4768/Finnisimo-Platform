import type { Locale } from '@/i18n/types'

export const CONTACT_INFO = {
  founder: 'Jonathan David Abad Estrada',
  githubUrl: 'https://github.com/David-Abad-4768',
  githubHandle: '@David-Abad-4768',
  youtubeUrl: 'https://www.youtube.com/@softfinn',
  youtubeHandle: '@softfinn',
  facebookUrl: 'https://www.facebook.com/share/1DnweCfWjA/',
  facebookHandle: 'SoftFinn',
  email: 'finnisimo4768@softfinn.net',
  phoneDisplay: '+52 56 1110 2889',
  phoneHref: 'tel:+525611102889',
  whatsappHref: 'https://wa.me/525611102889',
  webPrimary: 'https://softfinn.net',
  webCloud: 'https://softfinn.cloud',
} as const

export interface SocialChannel {
  id: 'github' | 'youtube' | 'facebook'
  name: string
  handle: string
  href: string
  iconSrc: string
  invertInDark?: boolean
}

export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    id: 'github',
    name: 'GitHub',
    handle: CONTACT_INFO.githubHandle,
    href: CONTACT_INFO.githubUrl,
    iconSrc: '/social/github.svg',
    invertInDark: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: CONTACT_INFO.youtubeHandle,
    href: CONTACT_INFO.youtubeUrl,
    iconSrc: '/social/youtube.svg',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: CONTACT_INFO.facebookHandle,
    href: CONTACT_INFO.facebookUrl,
    iconSrc: '/social/facebook.svg',
  },
] as const

export interface TimedWord {
  word: string
  startSec: number
  endSec: number
}

export interface StudioScene {
  id: string
  startSec: number
  endSec: number
  tag: Record<Locale, string>
  headline: Record<Locale, string>
  lowerThirdTitle: Record<Locale, string>
  lowerThirdSub: Record<Locale, string>
  calloutLabel: Record<Locale, string>
  calloutValue: string
  activeModelBadge: string
  voiceEngine: string
  words: Record<Locale, readonly TimedWord[]>
}

export const HERO_STUDIO_DURATION = 12 // 12 seconds @ 30fps = 360 frames

export const HERO_STUDIO_SCENES: Record<'16:9' | '9:16', readonly StudioScene[]> = {
  '16:9': [
    {
      id: 'doc-scene-1',
      startSec: 0,
      endSec: 4,
      tag: {
        en: 'CHAPTER 01 · LIVE RESEARCH',
        es: 'CAPÍTULO 01 · INVESTIGACIÓN',
      },
      headline: {
        en: 'Submarine Optical Backbones',
        es: 'Redes Ópticas Submarinas',
      },
      lowerThirdTitle: {
        en: 'PRIMARY SOURCE CITATION VERIFIED',
        es: 'FUENTE PRIMARIA VERIFICADA',
      },
      lowerThirdSub: {
        en: 'Transoceanic latency topology · TeleGeography + IEEE',
        es: 'Topología transoceánica · TeleGeography + IEEE',
      },
      calloutLabel: {
        en: 'VERIFIED CLAIMS',
        es: 'DATOS AUDITADOS',
      },
      calloutValue: '14 / 14 PASS',
      activeModelBadge: 'Research: Gemini Neon',
      voiceEngine: 'Voice: Local F5-TTS',
      words: {
        en: [
          { word: 'Every', startSec: 0.1, endSec: 0.5 },
          { word: 'documentary', startSec: 0.5, endSec: 1.2 },
          { word: 'script', startSec: 1.2, endSec: 1.6 },
          { word: 'starts', startSec: 1.6, endSec: 2.0 },
          { word: 'with', startSec: 2.0, endSec: 2.3 },
          { word: 'verified', startSec: 2.3, endSec: 2.9 },
          { word: 'primary', startSec: 2.9, endSec: 3.4 },
          { word: 'sources.', startSec: 3.4, endSec: 3.95 },
        ],
        es: [
          { word: 'Cada', startSec: 0.1, endSec: 0.45 },
          { word: 'guion', startSec: 0.45, endSec: 0.9 },
          { word: 'documental', startSec: 0.9, endSec: 1.6 },
          { word: 'inicia', startSec: 1.6, endSec: 2.05 },
          { word: 'con', startSec: 2.05, endSec: 2.3 },
          { word: 'fuentes', startSec: 2.3, endSec: 2.9 },
          { word: 'primarias', startSec: 2.9, endSec: 3.45 },
          { word: 'verificadas.', startSec: 3.45, endSec: 3.95 },
        ],
      },
    },
    {
      id: 'doc-scene-2',
      startSec: 4,
      endSec: 8,
      tag: {
        en: 'CHAPTER 02 · EDITORIAL AUDIT',
        es: 'CAPÍTULO 02 · AUDITORÍA EDITORIAL',
      },
      headline: {
        en: 'Cross-Model Factual Gate',
        es: 'Compuerta Factual Multi-Modelo',
      },
      lowerThirdTitle: {
        en: 'CLAUDE EDITORIAL · GEMINI CARBON AUDIT',
        es: 'EDICIÓN CLAUDE · AUDITORÍA GEMINI CARBON',
      },
      lowerThirdSub: {
        en: 'Zero unverified claims pass to voice or frame rendering',
        es: 'Ningún dato sin sustento llega a voz ni a renderizado',
      },
      calloutLabel: {
        en: 'ALIGNMENT DRIFT',
        es: 'PRECISIÓN DE SINCRONÍA',
      },
      calloutValue: '±12 ms · WhisperX',
      activeModelBadge: 'Editorial: Claude · Audit: Gemini Carbon',
      voiceEngine: 'Voice: Local F5-TTS',
      words: {
        en: [
          { word: 'Independent', startSec: 4.1, endSec: 4.75 },
          { word: 'models', startSec: 4.75, endSec: 5.2 },
          { word: 'audit', startSec: 5.2, endSec: 5.65 },
          { word: 'every', startSec: 5.65, endSec: 6.05 },
          { word: 'technical', startSec: 6.05, endSec: 6.65 },
          { word: 'fact', startSec: 6.65, endSec: 7.05 },
          { word: 'before', startSec: 7.05, endSec: 7.45 },
          { word: 'rendering.', startSec: 7.45, endSec: 7.95 },
        ],
        es: [
          { word: 'Modelos', startSec: 4.1, endSec: 4.65 },
          { word: 'independientes', startSec: 4.65, endSec: 5.4 },
          { word: 'auditan', startSec: 5.4, endSec: 5.9 },
          { word: 'cada', startSec: 5.9, endSec: 6.25 },
          { word: 'dato', startSec: 6.25, endSec: 6.6 },
          { word: 'técnico', startSec: 6.6, endSec: 7.15 },
          { word: 'antes', startSec: 7.15, endSec: 7.5 },
          { word: 'del render.', startSec: 7.5, endSec: 7.95 },
        ],
      },
    },
    {
      id: 'doc-scene-3',
      startSec: 8,
      endSec: 12,
      tag: {
        en: 'CHAPTER 03 · FRAME-ACCURATE OUTPUT',
        es: 'CAPÍTULO 03 · SALIDA POR FOTOGRAMA',
      },
      headline: {
        en: 'Broadcast 16:9 Deterministic Render',
        es: 'Render 16:9 Determinista',
      },
      lowerThirdTitle: {
        en: 'REMOTION COMPOSITOR · 1920x1080 @ 30 FPS',
        es: 'COMPOSITOR REMOTION · 1920x1080 @ 30 FPS',
      },
      lowerThirdSub: {
        en: 'Crisp typography, brand geometry, zero visual warping',
        es: 'Tipografía nítida, geometría exacta, cero distorsión',
      },
      calloutLabel: {
        en: 'OUTPUT SPEC',
        es: 'ESPECIFICACIÓN',
      },
      calloutValue: 'H.264 · -16 LUFS',
      activeModelBadge: 'Audit: Mistral · Render: Remotion',
      voiceEngine: 'Voice: Local F5-TTS',
      words: {
        en: [
          { word: 'Studio', startSec: 8.1, endSec: 8.55 },
          { word: 'motion', startSec: 8.55, endSec: 9.0 },
          { word: 'graphics', startSec: 9.0, endSec: 9.55 },
          { word: 'and', startSec: 9.55, endSec: 9.8 },
          { word: 'natural', startSec: 9.8, endSec: 10.35 },
          { word: 'narration', startSec: 10.35, endSec: 11.0 },
          { word: 'locked', startSec: 11.0, endSec: 11.4 },
          { word: 'to frame.', startSec: 11.4, endSec: 11.95 },
        ],
        es: [
          { word: 'Gráficos', startSec: 8.1, endSec: 8.65 },
          { word: 'de estudio', startSec: 8.65, endSec: 9.25 },
          { word: 'y locución', startSec: 9.25, endSec: 9.85 },
          { word: 'natural', startSec: 9.85, endSec: 10.35 },
          { word: 'sincronizados', startSec: 10.35, endSec: 11.2 },
          { word: 'al', startSec: 11.2, endSec: 11.4 },
          { word: 'fotograma.', startSec: 11.4, endSec: 11.95 },
        ],
      },
    },
  ],
  '9:16': [
    {
      id: 'promo-scene-1',
      startSec: 0,
      endSec: 4,
      tag: {
        en: 'SPOT 01 · LAUNCH HOOK',
        es: 'SPOT 01 · GANCHO COMERCIAL',
      },
      headline: {
        en: 'Zero AI Artifacts',
        es: 'Cero Artefactos IA',
      },
      lowerThirdTitle: {
        en: 'BRAND KIT LOCKED · #2E7BFF',
        es: 'BRAND KIT FIJADO · #2E7BFF',
      },
      lowerThirdSub: {
        en: 'Reels / TikTok / Shorts safe-zone layout',
        es: 'Zona segura para Reels / TikTok / Shorts',
      },
      calloutLabel: {
        en: 'ASPECT RATIO',
        es: 'FORMATO VERTICAL',
      },
      calloutValue: '1080 × 1920',
      activeModelBadge: 'Research: Gemini Neon',
      voiceEngine: 'Voice: StyleTTS2 ES/EN',
      words: {
        en: [
          { word: 'Launch', startSec: 0.1, endSec: 0.55 },
          { word: 'vertical', startSec: 0.55, endSec: 1.1 },
          { word: 'campaigns', startSec: 1.1, endSec: 1.75 },
          { word: 'with', startSec: 1.75, endSec: 2.05 },
          { word: 'crisp', startSec: 2.05, endSec: 2.55 },
          { word: 'brand', startSec: 2.55, endSec: 3.05 },
          { word: 'typography.', startSec: 3.05, endSec: 3.9 },
        ],
        es: [
          { word: 'Lanza', startSec: 0.1, endSec: 0.5 },
          { word: 'campañas', startSec: 0.5, endSec: 1.15 },
          { word: 'verticales', startSec: 1.15, endSec: 1.85 },
          { word: 'con', startSec: 1.85, endSec: 2.1 },
          { word: 'tipografía', startSec: 2.1, endSec: 2.85 },
          { word: 'de marca', startSec: 2.85, endSec: 3.35 },
          { word: 'nítida.', startSec: 3.35, endSec: 3.9 },
        ],
      },
    },
    {
      id: 'promo-scene-2',
      startSec: 4,
      endSec: 8,
      tag: {
        en: 'SPOT 02 · VOICE & PACING',
        es: 'SPOT 02 · VOZ Y RITMO',
      },
      headline: {
        en: 'Natural Bilingual Delivery',
        es: 'Locución Bilingüe Natural',
      },
      lowerThirdTitle: {
        en: 'CUSTOM EN/ES NEURAL VOICE',
        es: 'VOZ NEURONAL PROPIA EN/ES',
      },
      lowerThirdSub: {
        en: 'No recognizable stock TTS cadence',
        es: 'Sin cadencia robótica de catálogo',
      },
      calloutLabel: {
        en: 'CAPTION SYNC',
        es: 'SUBTÍTULOS',
      },
      calloutValue: 'WORD-LEVEL',
      activeModelBadge: 'Editorial: Claude · Audit: Mistral',
      voiceEngine: 'Voice: Local F5-TTS',
      words: {
        en: [
          { word: 'Human', startSec: 4.1, endSec: 4.6 },
          { word: 'bilingual', startSec: 4.6, endSec: 5.25 },
          { word: 'cadence', startSec: 5.25, endSec: 5.8 },
          { word: 'synced', startSec: 5.8, endSec: 6.3 },
          { word: 'to', startSec: 6.3, endSec: 6.55 },
          { word: 'every', startSec: 6.55, endSec: 7.05 },
          { word: 'beat.', startSec: 7.05, endSec: 7.9 },
        ],
        es: [
          { word: 'Cadencia', startSec: 4.1, endSec: 4.7 },
          { word: 'bilingüe', startSec: 4.7, endSec: 5.3 },
          { word: 'humana', startSec: 5.3, endSec: 5.85 },
          { word: 'sincronizada', startSec: 5.85, endSec: 6.7 },
          { word: 'con cada', startSec: 6.7, endSec: 7.25 },
          { word: 'corte.', startSec: 7.25, endSec: 7.9 },
        ],
      },
    },
    {
      id: 'promo-scene-3',
      startSec: 8,
      endSec: 12,
      tag: {
        en: 'SPOT 03 · WEBHOOK DELIVERY',
        es: 'SPOT 03 · ENTREGA WEBHOOK',
      },
      headline: {
        en: 'POST /v1/videos/generate',
        es: 'POST /v1/videos/generate',
      },
      lowerThirdTitle: {
        en: 'API-DRIVEN COMMERCIAL PIPELINE',
        es: 'PIPELINE COMERCIAL POR API',
      },
      lowerThirdSub: {
        en: 'Delivered ready for paid media distribution',
        es: 'Entregado listo para distribución en pauta',
      },
      calloutLabel: {
        en: 'WEBHOOK STATUS',
        es: 'ESTADO WEBHOOK',
      },
      calloutValue: '200 DELIVERED',
      activeModelBadge: 'Audit: Gemini Carbon · Render: Remotion',
      voiceEngine: 'Voice: IndexTTS-2.5-Pro',
      words: {
        en: [
          { word: 'One', startSec: 8.1, endSec: 8.45 },
          { word: 'API', startSec: 8.45, endSec: 8.9 },
          { word: 'call', startSec: 8.9, endSec: 9.3 },
          { word: 'delivers', startSec: 9.3, endSec: 9.95 },
          { word: 'studio-ready', startSec: 9.95, endSec: 10.8 },
          { word: 'brand', startSec: 10.8, endSec: 11.25 },
          { word: 'spots.', startSec: 11.25, endSec: 11.9 },
        ],
        es: [
          { word: 'Una', startSec: 8.1, endSec: 8.45 },
          { word: 'sola', startSec: 8.45, endSec: 8.85 },
          { word: 'llamada', startSec: 8.85, endSec: 9.45 },
          { word: 'entrega', startSec: 9.45, endSec: 10.05 },
          { word: 'spots', startSec: 10.05, endSec: 10.55 },
          { word: 'listos para', startSec: 10.55, endSec: 11.25 },
          { word: 'emisión.', startSec: 11.25, endSec: 11.9 },
        ],
      },
    },
  ],
}

export type CommercialCaseId = 'launch-ad' | 'tech-doc' | 'bilingual-api'

export interface StoryboardFrame {
  timeLabel: string
  kicker: Record<Locale, string>
  title: Record<Locale, string>
  metricLabel: Record<Locale, string>
  metricValue: string
  caption: Record<Locale, string>
}

export interface CommercialCaseSpec {
  id: CommercialCaseId
  aspect: '9:16' | '16:9'
  durationSec: number
  resolution: string
  models: readonly string[]
  voiceModel: string
  videoSamplePath: string
  audioSamplePaths: Record<Locale, string>
  frames: readonly StoryboardFrame[]
}

export const COMMERCIAL_CASES: readonly CommercialCaseSpec[] = [
  {
    id: 'launch-ad',
    aspect: '9:16',
    durationSec: 15,
    resolution: '1080×1920 · 30 fps',
    models: ['Gemini Neon', 'Claude', 'Gemini Carbon'],
    voiceModel: 'F5-TTS Custom',
    videoSamplePath: '/samples/video/shortform-9x16.mp4',
    audioSamplePaths: {
      en: '/samples/audio/f5-tts-en.wav',
      es: '/samples/audio/f5-tts-es.wav',
    },
    frames: [
      {
        timeLabel: '00:00 – 00:05',
        kicker: { en: 'BEAT 01 · OPENING HOOK', es: 'CORTE 01 · APERTURA' },
        title: {
          en: 'Brand-locked product reveal without generative shimmer',
          es: 'Presentación fiel a la marca sin parpadeo generativo',
        },
        metricLabel: { en: 'COLOR LOCK', es: 'PALETA FIJA' },
        metricValue: '#19295A / #2E7BFF',
        caption: {
          en: 'Stop shipping ads that look generated by a template.',
          es: 'Deja de publicar anuncios que delatan plantillas genéricas.',
        },
      },
      {
        timeLabel: '00:05 – 00:10',
        kicker: { en: 'BEAT 02 · FEATURE CALLOUT', es: 'CORTE 02 · PROPUESTA' },
        title: {
          en: 'Kinetic typography synced word-by-word to natural voice',
          es: 'Tipografía cinética sincronizada palabra a palabra',
        },
        metricLabel: { en: 'WORD SYNC', es: 'SINCRONÍA' },
        metricValue: 'WhisperX 30 fps',
        caption: {
          en: 'Every headline locks cleanly to millisecond speech timing.',
          es: 'Cada titular se ajusta al milisegundo con la locución.',
        },
      },
      {
        timeLabel: '00:10 – 00:15',
        kicker: { en: 'BEAT 03 · CTA END-CARD', es: 'CORTE 03 · CIERRE CTA' },
        title: {
          en: 'Reels, TikTok & Shorts safe-zone end card with brand mark',
          es: 'Cierre en zona segura para Reels, TikTok y Shorts',
        },
        metricLabel: { en: 'DELIVERABLE', es: 'ENTREGABLE' },
        metricValue: 'MP4 · -16 LUFS',
        caption: {
          en: 'Built programmatically. Ready for paid media immediately.',
          es: 'Compilado por código. Listo para pauta de inmediato.',
        },
      },
    ],
  },
  {
    id: 'tech-doc',
    aspect: '16:9',
    durationSec: 18,
    resolution: '1920×1080 · 30 fps',
    models: ['Gemini Hydrogen', 'Claude', 'Mistral'],
    voiceModel: 'StyleTTS2 Documentary',
    videoSamplePath: '/samples/video/longform-16x9.mp4',
    audioSamplePaths: {
      en: '/samples/audio/styletts2-en.wav',
      es: '/samples/audio/styletts2-es.wav',
    },
    frames: [
      {
        timeLabel: '00:00 – 00:06',
        kicker: { en: 'CHAPTER I · CONTEXT', es: 'CAPÍTULO I · CONTEXTO' },
        title: {
          en: 'Deep-sea optical links powering global inference clusters',
          es: 'Enlaces ópticos submarinos detrás de la inferencia global',
        },
        metricLabel: { en: 'SOURCES CITED', es: 'FUENTES CITADAS' },
        metricValue: '14 PRIMARY DOCS',
        caption: {
          en: 'Beneath three thousand meters of water, glass fibers carry global compute.',
          es: 'A tres mil metros de profundidad, fibras de vidrio enlazan el cómputo global.',
        },
      },
      {
        timeLabel: '00:06 – 00:12',
        kicker: { en: 'CHAPTER II · DATA VISUAL', es: 'CAPÍTULO II · DATOS' },
        title: {
          en: 'Verified architectural overlays rendered with razor typography',
          es: 'Capas de datos verificadas con tipografía de precisión',
        },
        metricLabel: { en: 'AUDIT GATE', es: 'AUDITORÍA' },
        metricValue: 'CLAUDE + MISTRAL',
        caption: {
          en: 'Every figure on screen passes an independent cross-model audit.',
          es: 'Cada cifra en pantalla supera una auditoría independiente entre modelos.',
        },
      },
      {
        timeLabel: '00:12 – 00:18',
        kicker: { en: 'CHAPTER III · SYNTHESIS', es: 'CAPÍTULO III · SÍNTESIS' },
        title: {
          en: 'Calm documentary pacing with studio-grade audio normalization',
          es: 'Ritmo documental sobrio con normalización de estudio',
        },
        metricLabel: { en: 'FORMAT', es: 'FORMATO' },
        metricValue: '16:9 BROADCAST',
        caption: {
          en: 'Long-form visual journalism without synthetic visual artifacts.',
          es: 'Periodismo visual de formato largo sin deformaciones sintéticas.',
        },
      },
    ],
  },
  {
    id: 'bilingual-api',
    aspect: '16:9',
    durationSec: 12,
    resolution: '16:9 + 9:16 · EN & ES',
    models: ['Gemini Neon', 'Claude', 'Gemini Carbon'],
    voiceModel: 'IndexTTS-2.5-Pro EN/ES',
    videoSamplePath: '/samples/video/longform-16x9.mp4',
    audioSamplePaths: {
      en: '/samples/audio/indextts-2.5-pro-en.wav',
      es: '/samples/audio/indextts-2.5-pro-es.wav',
    },
    frames: [
      {
        timeLabel: '00:00 – 00:04',
        kicker: { en: 'API CALL · SINGLE BRIEF', es: 'API · UN SOLO BRIEF' },
        title: {
          en: 'One JSON request triggers parallel EN & ES productions',
          es: 'Una petición JSON dispara producciones EN y ES en paralelo',
        },
        metricLabel: { en: 'ENDPOINT', es: 'ENDPOINT' },
        metricValue: '/v1/videos/generate',
        caption: {
          en: 'Submit one structured brief for both English and Spanish markets.',
          es: 'Envía un solo brief estructurado para mercados en inglés y español.',
        },
      },
      {
        timeLabel: '00:04 – 00:08',
        kicker: { en: 'LOCALIZATION · VOICE IDENTITY', es: 'LOCALIZACIÓN · IDENTIDAD' },
        title: {
          en: 'Same speaker timbre preserved across bilingual deliverables',
          es: 'Mismo timbre de voz preservado en ambos idiomas',
        },
        metricLabel: { en: 'SPEAKER LOCK', es: 'IDENTIDAD VOCAL' },
        metricValue: 'EN + ES UNIFIED',
        caption: {
          en: 'Technical names stay accurate while narration adapts naturally.',
          es: 'Los términos técnicos se mantienen exactos con entonación natural.',
        },
      },
      {
        timeLabel: '00:08 – 00:12',
        kicker: { en: 'WEBHOOK · 4 DELIVERABLES', es: 'WEBHOOK · 4 ENTREGABLES' },
        title: {
          en: 'Landscape & vertical MP4 URLs returned via signed webhook',
          es: 'URLs MP4 horizontales y verticales entregadas por webhook',
        },
        metricLabel: { en: 'OUTPUTS', es: 'SALIDAS' },
        metricValue: '4× H.264 MP4',
        caption: {
          en: 'Direct delivery to your CMS, ad manager, or client dashboard.',
          es: 'Entrega directa a tu CMS, gestor de campañas o panel de clientes.',
        },
      },
    ],
  },
] as const

export interface SimulatorStep {
  status: string
  engine: string
  label: Record<Locale, string>
  elapsedMs: number
}

export const API_SIMULATOR_STEPS: readonly SimulatorStep[] = [
  {
    status: 'queued',
    engine: 'api-gateway',
    label: {
      en: 'Job accepted and validated against brand schema',
      es: 'Trabajo aceptado y validado contra esquema de marca',
    },
    elapsedMs: 180,
  },
  {
    status: 'researching',
    engine: 'gemini-neon',
    label: {
      en: 'Retrieving live sources & assembling cited brief',
      es: 'Recuperando fuentes en vivo y armando dossier citado',
    },
    elapsedMs: 620,
  },
  {
    status: 'editorial_audit',
    engine: 'claude + gemini-carbon',
    label: {
      en: 'Drafting narrative & auditing every factual claim',
      es: 'Redactando narrativa y auditando cada dato factual',
    },
    elapsedMs: 1180,
  },
  {
    status: 'voice_synthesis',
    engine: 'f5-tts-es / en',
    label: {
      en: 'Synthesizing custom neural narration (-16 LUFS)',
      es: 'Sintetizando locución neuronal propia (-16 LUFS)',
    },
    elapsedMs: 1740,
  },
  {
    status: 'whisperx_align',
    engine: 'whisperx',
    label: {
      en: 'Generating millisecond word-level caption timestamps',
      es: 'Generando marcas de tiempo por palabra al milisegundo',
    },
    elapsedMs: 2220,
  },
  {
    status: 'remotion_render',
    engine: 'remotion-30fps',
    label: {
      en: 'Compositing deterministic frames & encoding H.264 MP4',
      es: 'Componiendo fotogramas deterministas y codificando H.264 MP4',
    },
    elapsedMs: 2780,
  },
  {
    status: 'completed',
    engine: 'webhook-dispatcher',
    label: {
      en: 'Deliverables signed & webhook dispatched (200 OK)',
      es: 'Entregables firmados y webhook despachado (200 OK)',
    },
    elapsedMs: 3200,
  },
] as const
