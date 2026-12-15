import type { Locale } from '@/i18n/types'

export type TechPillarId = 'ai-models' | 'gpu-voice' | 'engine-backend'

export interface TechStackItem {
  id: string
  name: string
  logoSrc?: string
  invertInDark?: boolean
  emblemLabel?: string
  emblemSub?: string
  role: Record<Locale, string>
}

export interface TechPillar {
  id: TechPillarId
  code: string
  title: Record<Locale, string>
  filterLabel: Record<Locale, string>
  items: readonly TechStackItem[]
}

export const TECH_STACK_PILLARS: readonly TechPillar[] = [
  {
    id: 'ai-models',
    code: 'AI_MODELS',
    title: {
      en: 'Frontier AI & Auditing',
      es: 'Modelos de IA y Verificación',
    },
    filterLabel: {
      en: 'AI & LLMs',
      es: 'IA & LLMs',
    },
    items: [
      {
        id: 'gemini',
        name: 'Google Gemini',
        logoSrc: '/tech/gemini.svg',
        role: {
          en: 'Multimodal research synthesis & structured scripting (Gemini Neon · Hydrogen · Carbon).',
          es: 'Síntesis multimodal de investigación y guionización estructurada (Gemini Neon · Hydrogen · Carbon).',
        },
      },
      {
        id: 'claude',
        name: 'Claude (Anthropic)',
        logoSrc: '/tech/claude.svg',
        role: {
          en: 'Editorial narrative direction, long-form script craft & anti-cliché writing.',
          es: 'Dirección narrativa editorial, guiones de formato largo y redacción sin clichés.',
        },
      },
      {
        id: 'mistral',
        name: 'Mistral',
        logoSrc: '/tech/mistral.svg',
        role: {
          en: 'Independent cross-model factual audit gate before media compute.',
          es: 'Compuerta independiente de auditoría factual entre modelos antes del cómputo multimedia.',
        },
      },
    ],
  },
  {
    id: 'gpu-voice',
    code: 'GPU_&_VOICE',
    title: {
      en: 'Local GPU Compute & Neural Voice',
      es: 'Cómputo GPU, Audio y Voz',
    },
    filterLabel: {
      en: 'GPU & Audio',
      es: 'GPU & Audio',
    },
    items: [
      {
        id: 'nvidia',
        name: 'NVIDIA',
        logoSrc: '/tech/nvidia.svg',
        role: {
          en: 'Local CUDA acceleration for sovereign on-premise inference & voice fine-tuning.',
          es: 'Aceleración CUDA local para inferencia soberana on-premise y ajuste de voz.',
        },
      },
      {
        id: 'pytorch',
        name: 'PyTorch',
        logoSrc: '/tech/pytorch.svg',
        role: {
          en: 'Neural model training, checkpoint fine-tuning & GPU audio pipelines.',
          es: 'Entrenamiento neuronal, ajuste de checkpoints y pipelines de audio en GPU.',
        },
      },
      {
        id: 'whisper',
        name: 'Whisper (OpenAI / WhisperX)',
        logoSrc: '/tech/whisper.svg',
        invertInDark: true,
        role: {
          en: 'Millisecond forced word-level alignment for captions & deterministic scene cuts.',
          es: 'Alineación forzada por palabra al milisegundo para subtítulos y cortes deterministas.',
        },
      },
      {
        id: 'studio-voice',
        name: 'Studio Voice (Custom Neural TTS)',
        emblemLabel: 'SV',
        emblemSub: 'STUDIO VOICE · F5-TTS / StyleTTS2',
        role: {
          en: 'Proprietary local bilingual EN/ES voice checkpoints trained on transcripts.tsv.',
          es: 'Checkpoints locales propietarios de voz bilingüe EN/ES entrenados sobre transcripts.tsv.',
        },
      },
    ],
  },
  {
    id: 'engine-backend',
    code: 'ENGINE_&_BACKEND',
    title: {
      en: 'Rendering & Distributed Backend',
      es: 'Renderizado y Arquitectura',
    },
    filterLabel: {
      en: 'Backend & Render',
      es: 'Backend & Render',
    },
    items: [
      {
        id: 'remotion',
        name: 'Remotion',
        logoSrc: '/tech/remotion.svg',
        role: {
          en: 'Deterministic frame-accurate 16:9 & 9:16 programmatic video rendering.',
          es: 'Renderizado programático determinista en 16:9 y 9:16 exacto por fotograma.',
        },
      },
      {
        id: 'python',
        name: 'Python',
        logoSrc: '/tech/python.svg',
        role: {
          en: 'AI orchestration workers, audio processing & multimodal ML pipelines.',
          es: 'Workers de orquestación IA, procesamiento de audio y pipelines multimodales ML.',
        },
      },
      {
        id: 'dotnet',
        name: '.NET',
        logoSrc: '/tech/dotnet.svg',
        role: {
          en: 'High-performance enterprise APIs, backend services & gateway layer.',
          es: 'APIs empresariales de alto rendimiento, servicios backend y capa gateway.',
        },
      },
      {
        id: 'aspire',
        name: '.NET Aspire',
        logoSrc: '/tech/aspire.svg',
        role: {
          en: 'Cloud-native service orchestration, telemetry & local-to-cloud deployment.',
          es: 'Orquestación cloud-native de servicios, telemetría y despliegue local a nube.',
        },
      },
    ],
  },
] as const
