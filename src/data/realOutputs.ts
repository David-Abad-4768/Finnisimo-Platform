import type { Locale } from '@/i18n/types'

export interface LongFormOutput {
  id: string
  badge: Record<Locale, string>
  title: Record<Locale, string>
  subtitle: Record<Locale, string>
  description: Record<Locale, string>
  resolution: string
  fps: number
  durationLabel: string
  chaptersCount: number
  models: readonly string[]
  videoSrc?: string
  posterSrc?: string
  chapters?: readonly {
    label: Record<Locale, string>
    startSec: number
    timecode: string
  }[]
}

export interface ShortReelOutput {
  id: string
  shortNumber: string
  compositionId: string
  badge: string
  title: Record<Locale, string>
  hookDisplay: Record<Locale, string>
  openingLine: Record<Locale, string>
  description: Record<Locale, string>
  resolution: string
  fps: number
  durationSec: number
  sceneCount: number
  models: readonly string[]
  /** Set to a verified /samples/video/shorts/... path when exported .mp4 is present on disk */
  videoSrc?: string
  posterSrc?: string
}

export const REAL_LONG_FORM_OUTPUTS: readonly LongFormOutput[] = [
  {
    id: 'rtx5070-vs-rx9070',
    badge: {
      en: '16:9 · 1920×1080 @ 30 fps · Rendered via Remotion',
      es: '16:9 · 1920×1080 @ 30 fps · Renderizado en Remotion',
    },
    title: {
      en: 'NVIDIA RTX 5070 vs AMD RX 9070 — Full Technical Documentary',
      es: 'NVIDIA RTX 5070 vs AMD RX 9070 — Análisis Técnico Completo',
    },
    subtitle: {
      en: '1440p gaming benchmarks, Ray Tracing, power efficiency & 2026 street pricing',
      es: 'Rendimiento en 1440p, Ray Tracing, consumo real y precios de calle en 2026',
    },
    description: {
      en: 'Full 9-minute-58-second automated Remotion production composed from 62 audited sentences across 8 chapters—complete with verified benchmark charts, hardware overlays, and word-level highlighted captions.',
      es: 'Producción completa de 9 minutos y 58 segundos generada en Remotion a partir de 62 oraciones auditadas en 8 capítulos, con gráficas verificadas de rendimiento, capas técnicas y subtítulos sincronizados por palabra.',
    },
    resolution: '1920×1080',
    fps: 30,
    durationLabel: '09:58',
    chaptersCount: 8,
    models: ['Gemini Neon', 'Claude', 'Mistral', 'WhisperX', 'Remotion'],
    videoSrc:
      '/samples/video/long/out/long/softfinn_pc_20261204-pc-test-rtx5070-vs-rx9070.mp4',
    posterSrc: '/samples/video/rtx5070-vs-rx9070-poster.jpg',
    chapters: [
      {
        label: { en: 'Ch 01–02 · Price & Architecture', es: 'Cap 01–02 · Precio y Arquitectura' },
        startSec: 0,
        timecode: '00:00',
      },
      {
        label: { en: 'Ch 03–04 · 1440p & Path Tracing', es: 'Cap 03–04 · 1440p y Path Tracing' },
        startSec: 153,
        timecode: '02:33',
      },
      {
        label: { en: 'Ch 05–06 · DLSS 4, FSR 4 & Power', es: 'Cap 05–06 · DLSS 4, FSR 4 y Consumo' },
        startSec: 311,
        timecode: '05:11',
      },
      {
        label: { en: 'Ch 07–08 · Street Pricing & Verdict', es: 'Cap 07–08 · Precios y Veredicto' },
        startSec: 465,
        timecode: '07:45',
      },
    ],
  },
  {
    id: 'multi-short-suite-project',
    badge: {
      en: '16:9 / 9:16 · Remotion Multi-Composition Pipeline',
      es: '16:9 / 9:16 · Pipeline Multi-Composición Remotion',
    },
    title: {
      en: 'Cross-Format Remotion Architecture — 1 Long-Form -> 6 Vertical Reels',
      es: 'Arquitectura Cross-Format Remotion — 1 Video Largo -> 6 Reels Verticales',
    },
    subtitle: {
      en: 'Shared audited script graph & media catalog compiling widescreen and 9:16 editions',
      es: 'Grafo compartido de guion auditado y catálogo multimedia para 16:9 y 9:16',
    },
    description: {
      en: 'From the same verified hardware dossier and WhisperX word alignment manifest, finnisimo-platform compiles both the 1440p60 widescreen YouTube edition and six independent 1440×2560 vertical compositions tailored for Reels, TikTok, and Shorts.',
      es: 'A partir del mismo dossier verificado y manifiesto de alineación WhisperX, finnisimo-platform compila tanto la edición panorámica 1440p60 para YouTube como seis composiciones verticales 1440×2560 independientes para Reels, TikTok y Shorts.',
    },
    resolution: '2560×1440 + 1440×2560',
    fps: 60,
    durationLabel: '6 × 90s',
    chaptersCount: 6,
    models: ['Gemini Hydrogen', 'Claude', 'Gemini Carbon', 'Local TTS', 'Remotion'],
    posterSrc: '/samples/video/rtx5070-vs-rx9070-poster.jpg',
  },
] as const

export const REAL_SHORTS_OUTPUTS: readonly ShortReelOutput[] = [
  {
    id: 'short_01',
    shortNumber: '01',
    compositionId: 'short-01',
    badge: 'Short 01 · 9:16 · Remotion',
    title: {
      en: 'RTX 5070 vs RX 9070: Price & VRAM Dilemma',
      es: 'RTX 5070 vs RX 9070: Dilema real de precio y VRAM',
    },
    hookDisplay: {
      en: 'RTX 5070 vs RX 9070: Price Dilemma',
      es: 'RTX 5070 o RX 9070: Dilema de Precio',
    },
    openingLine: {
      en: 'Would you pay up to $869 USD for a mid-range GPU shipping with only 12 GB of VRAM?',
      es: '¿Pagarías hasta $869 USD por una GPU de gama media con apenas 12 GB de VRAM?',
    },
    description: {
      en: '6-scene vertical breakdown contrasting 12 GB GDDR7 vs 16 GB VRAM street pricing in 2026.',
      es: 'Desglose vertical en 6 escenas contrastando 12 GB GDDR7 frente a 16 GB y precios reales en 2026.',
    },
    resolution: '1440×2560',
    fps: 60,
    durationSec: 84,
    sceneCount: 6,
    models: ['Gemini Neon', 'Claude', 'WhisperX', 'Remotion'],
  },
  {
    id: 'short_02',
    shortNumber: '02',
    compositionId: 'short-02',
    badge: 'Short 02 · 9:16 · Remotion',
    title: {
      en: 'Blackwell vs RDNA 4: Head-to-Head Specs',
      es: 'Blackwell vs RDNA 4: Especificaciones cara a cara',
    },
    hookDisplay: {
      en: 'Blackwell vs RDNA 4: Key Specs',
      es: 'Blackwell vs RDNA 4: Especificaciones Clave',
    },
    openingLine: {
      en: 'On paper, RTX 5070 and RX 9070 defend two opposing philosophies: speed & software vs raw capacity & bus width.',
      es: 'Sobre el papel, la RTX 5070 y la RX 9070 defienden dos filosofías opuestas: velocidad y software frente a capacidad y bus.',
    },
    description: {
      en: '7-scene hardware spec comparison with fixed left/right brand layout and kinetic callouts.',
      es: 'Comparativa técnica de 7 escenas con diseño fijo izquierda/derecha y tarjetas cinéticas.',
    },
    resolution: '1440×2560',
    fps: 60,
    durationSec: 86,
    sceneCount: 7,
    models: ['Gemini Hydrogen', 'Claude', 'WhisperX', 'Remotion'],
  },
  {
    id: 'short_03',
    shortNumber: '03',
    compositionId: 'short-03',
    badge: 'Short 03 · 9:16 · Remotion',
    title: {
      en: '1440p & Path Tracing Benchmark Duel',
      es: 'Duelo real en 1440p y Path Tracing',
    },
    hookDisplay: {
      en: 'RTX 5070 vs RX 9070: 1440p Duel',
      es: 'RTX 5070 vs RX 9070: Duelo 1440p',
    },
    openingLine: {
      en: 'Does NVIDIA really dominate every ray-traced title? Facing RX 9070 against RTX 5070 at 1440p breaks old assumptions.',
      es: '¿De verdad NVIDIA aplasta siempre en ray tracing? Al enfrentar RX 9070 y RTX 5070 en 1440p, los resultados rompen mitos.',
    },
    description: {
      en: '6-scene benchmark reel animating verified 1440p raster, Ray Tracing, and Path Tracing deltas.',
      es: 'Reel de 6 escenas animando diferencias verificadas en 1440p nativo, Ray Tracing y Path Tracing.',
    },
    resolution: '1440×2560',
    fps: 60,
    durationSec: 81,
    sceneCount: 6,
    models: ['Gemini Carbon', 'Mistral', 'WhisperX', 'Remotion'],
  },
  {
    id: 'short_04',
    shortNumber: '04',
    compositionId: 'short-04',
    badge: 'Short 04 · 9:16 · Remotion',
    title: {
      en: 'DLSS 4 vs FSR 4: Real Power & Thermals',
      es: 'DLSS 4 vs FSR 4: Consumo y temperatura real',
    },
    hookDisplay: {
      en: 'DLSS 4 vs FSR 4: Real Power Draw',
      es: 'DLSS 4 vs FSR 4: Consumo Real',
    },
    openingLine: {
      en: 'Think RTX 5070 pulls more wall power just because its spec sheet lists 250 W vs 220 W on RX 9070?',
      es: '¿Crees que la RTX 5070 gasta más luz solo por anunciar 250 W frente a los 220 W de la RX 9070?',
    },
    description: {
      en: '6-scene upscaling, driver stability, FPS-per-Watt efficiency, and load temperature HUD breakdown.',
      es: 'Desglose de 6 escenas sobre reescalado, estabilidad de drivers, eficiencia FPS/W y temperaturas bajo carga.',
    },
    resolution: '1440×2560',
    fps: 60,
    durationSec: 88,
    sceneCount: 6,
    models: ['Gemini Neon', 'Claude', 'WhisperX', 'Remotion'],
  },
  {
    id: 'short_05',
    shortNumber: '05',
    compositionId: 'short-05',
    badge: 'Short 05 · 9:16 · Remotion',
    title: {
      en: 'The 2026 Street Pricing Trap',
      es: 'La trampa de precios entre RTX 5070 y RX 9070',
    },
    hookDisplay: {
      en: 'The 2026 Pricing Trap',
      es: 'La Trampa de Precios en 2026',
    },
    openingLine: {
      en: 'On launch day both cards listed at $549 USD and asked for a 650 W PSU—real retail shelves tell a different story.',
      es: 'En papel ambas salieron en $549 USD con fuente de 650 W, pero los precios reales en tienda cuentan otra historia.',
    },
    description: {
      en: '8-scene street-price markup analysis contrasting MSRP claims against live 2026 retail listings.',
      es: 'Análisis en 8 escenas sobre sobreprecios en 2026 comparando precio oficial contra precio real de compra.',
    },
    resolution: '1440×2560',
    fps: 60,
    durationSec: 94,
    sceneCount: 8,
    models: ['Gemini Hydrogen', 'Mistral', 'WhisperX', 'Remotion'],
  },
  {
    id: 'short_06',
    shortNumber: '06',
    compositionId: 'short-06',
    badge: 'Short 06 · 9:16 · Remotion',
    title: {
      en: 'Final Buying Verdict by User Profile',
      es: 'Veredicto final según tu perfil de uso',
    },
    hookDisplay: {
      en: 'Which GPU Should You Buy?',
      es: '¿Cuál Debes Comprar en 2026?',
    },
    openingLine: {
      en: 'Which card should you actually buy between RTX 5070 and RX 9070 based on workload and budget?',
      es: '¿Cuál comprar entre la RTX 5070 y la RX 9070 según tu flujo de trabajo y presupuesto real?',
    },
    description: {
      en: '7-scene decision matrix rendered purely in Remotion data graphics for creators, gamers, and local AI users.',
      es: 'Matriz de decisión en 7 escenas renderizada en gráficos de datos Remotion para creadores, gamers e IA local.',
    },
    resolution: '1440×2560',
    fps: 60,
    durationSec: 91,
    sceneCount: 7,
    models: ['Gemini Carbon', 'Claude', 'WhisperX', 'Remotion'],
  },
] as const
