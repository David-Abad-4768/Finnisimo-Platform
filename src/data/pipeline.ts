import type { Locale, StageId } from '@/i18n/types'

export interface PipelineStageSpec {
  id: StageId
  order: number
  flowNode: string
  kafkaTopic: string
  stack: readonly string[]
  runtimeType: 'cloud-api' | 'local-cuda' | 'node-render'
  minioPrefix: string
  minioArtifactPattern: string
  payload: Record<string, unknown>
}

export const PIPELINE_STAGES: readonly PipelineStageSpec[] = [
  {
    id: 'research',
    order: 1,
    flowNode: 'Tavily + gemini-3.5-flash-lite',
    kafkaTopic: 'pipeline.research.completed',
    stack: ['Python 3.12', 'Tavily Search API', 'gemini-3.5-flash-lite', 'MinIO SDK'],
    runtimeType: 'cloud-api',
    minioPrefix: 'raw-research/',
    minioArtifactPattern: 's3://finnisimo-artifacts/raw-research/{job_id}/dossier.json',
    payload: {
      event_id: 'evt_01JMR8K2N6V4Q1Z8X5B9P7W3TC',
      topic: 'pipeline.research.completed',
      job_id: 'job_2026_12_15_kv_cache_quant',
      timestamp_utc: '2026-12-15T08:14:22.418Z',
      stage: 'research_synthesis',
      models: {
        retrieval: 'tavily-search-advanced',
        synthesis: 'gemini-3.5-flash-lite',
      },
      locales_requested: ['en', 'es'],
      artifacts: {
        dossier_uri:
          's3://finnisimo-artifacts/raw-research/job_2026_12_15_kv_cache_quant/dossier.json',
        draft_script_en_uri:
          's3://finnisimo-artifacts/raw-research/job_2026_12_15_kv_cache_quant/draft.en.json',
        draft_script_es_uri:
          's3://finnisimo-artifacts/raw-research/job_2026_12_15_kv_cache_quant/draft.es.json',
        sha256:
          '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
      },
      sources_indexed: 14,
      claim_count: 23,
    },
  },
  {
    id: 'audit',
    order: 2,
    flowNode: 'mistral-medium-2604',
    kafkaTopic: 'pipeline.audit.approved',
    stack: ['Python 3.12', 'mistral-medium-2604', 'Pydantic v2', 'MinIO SDK'],
    runtimeType: 'cloud-api',
    minioPrefix: 'audited-scripts/',
    minioArtifactPattern: 's3://finnisimo-artifacts/audited-scripts/{job_id}/script.{locale}.json',
    payload: {
      event_id: 'evt_01JMR8P9T4A2M6C8H3D1R5Y0QF',
      topic: 'pipeline.audit.approved',
      job_id: 'job_2026_12_15_kv_cache_quant',
      timestamp_utc: '2026-12-15T08:15:09.102Z',
      stage: 'editorial_factual_audit',
      auditor_model: 'mistral-medium-2604',
      verdict: 'APPROVED_WITH_REVISIONS',
      claims_checked: 23,
      claims_flagged: 2,
      revisions_applied: [
        'Corrected KV-cache byte formula for GQA head ratios',
        'Replaced unverified latency claim with [BENCHMARK_PENDING]',
      ],
      artifacts: {
        audited_en_uri:
          's3://finnisimo-artifacts/audited-scripts/job_2026_12_15_kv_cache_quant/script.en.json',
        audited_es_uri:
          's3://finnisimo-artifacts/audited-scripts/job_2026_12_15_kv_cache_quant/script.es.json',
        audit_report_uri:
          's3://finnisimo-artifacts/audited-scripts/job_2026_12_15_kv_cache_quant/audit_report.json',
      },
    },
  },
  {
    id: 'synthesis',
    order: 3,
    flowNode: 'F5-TTS / StyleTTS2',
    kafkaTopic: 'pipeline.audio.synthesized',
    stack: ['PyTorch CUDA', 'F5-TTS', 'StyleTTS2', 'IndexTTS-2.5-Pro', 'FFmpeg'],
    runtimeType: 'local-cuda',
    minioPrefix: 'audio-stems/',
    minioArtifactPattern: 's3://finnisimo-artifacts/audio-stems/{job_id}/{model}.{locale}.wav',
    payload: {
      event_id: 'evt_01JMR8W3E8K9L2N5P7Q0S4V6XB',
      topic: 'pipeline.audio.synthesized',
      job_id: 'job_2026_12_15_kv_cache_quant',
      timestamp_utc: '2026-12-15T08:16:44.875Z',
      stage: 'local_voice_synthesis',
      tts_engine: 'F5-TTS',
      checkpoint_id: 'softfinn_bilingual_v2_step48000',
      dataset_manifest: 'transcripts.tsv',
      audio_spec: {
        sample_rate_hz: 24000,
        channels: 1,
        format: 'pcm_s16le',
        loudness_lufs: -16.0,
      },
      artifacts: {
        stem_en_uri:
          's3://finnisimo-artifacts/audio-stems/job_2026_12_15_kv_cache_quant/f5tts.en.wav',
        stem_es_uri:
          's3://finnisimo-artifacts/audio-stems/job_2026_12_15_kv_cache_quant/f5tts.es.wav',
        duration_sec_en: '[BENCHMARK_PENDING]',
        duration_sec_es: '[BENCHMARK_PENDING]',
      },
    },
  },
  {
    id: 'alignment',
    order: 4,
    flowNode: 'WhisperX',
    kafkaTopic: 'pipeline.alignment.ready',
    stack: ['PyTorch CUDA', 'WhisperX', 'wav2vec2 forced aligner', 'MinIO SDK'],
    runtimeType: 'local-cuda',
    minioPrefix: 'alignments/',
    minioArtifactPattern: 's3://finnisimo-artifacts/alignments/{job_id}/words.{locale}.json',
    payload: {
      event_id: 'evt_01JMR904G1B5R8T2W6Y9C3M7ZN',
      topic: 'pipeline.alignment.ready',
      job_id: 'job_2026_12_15_kv_cache_quant',
      timestamp_utc: '2026-12-15T08:17:18.290Z',
      stage: 'forced_word_alignment',
      aligner: 'WhisperX',
      alignment_backbone: 'wav2vec2-base-960h / wav2vec2-large-xlsr-53-spanish',
      artifacts: {
        alignment_en_uri:
          's3://finnisimo-artifacts/alignments/job_2026_12_15_kv_cache_quant/words.en.json',
        alignment_es_uri:
          's3://finnisimo-artifacts/alignments/job_2026_12_15_kv_cache_quant/words.es.json',
      },
      sample_word_span: {
        word: 'quantization',
        start_ms: 4120,
        end_ms: 4860,
        confidence: 0.94,
        cue_trigger: 'code_callout_02',
      },
    },
  },
  {
    id: 'render',
    order: 5,
    flowNode: 'Remotion',
    kafkaTopic: 'pipeline.render.completed',
    stack: ['Remotion', 'React 19', 'TypeScript', 'Chromium Headless', 'FFmpeg'],
    runtimeType: 'node-render',
    minioPrefix: 'renders/',
    minioArtifactPattern: 's3://finnisimo-artifacts/renders/{job_id}/{aspect}.{locale}.mp4',
    payload: {
      event_id: 'evt_01JMR988J7D3F9H2K5N8Q1S4VY',
      topic: 'pipeline.render.completed',
      job_id: 'job_2026_12_15_kv_cache_quant',
      timestamp_utc: '2026-12-15T08:21:05.612Z',
      stage: 'programmatic_video_render',
      renderer: 'Remotion',
      fps: 30,
      codec: 'h264',
      outputs: [
        {
          aspect: '16:9',
          resolution: '1920x1080',
          target: 'YouTube',
          locale: 'en',
          uri: 's3://finnisimo-artifacts/renders/job_2026_12_15_kv_cache_quant/16x9.en.mp4',
        },
        {
          aspect: '9:16',
          resolution: '1080x1920',
          target: 'Shorts / Reels / TikTok / Facebook',
          locale: 'es',
          uri: 's3://finnisimo-artifacts/renders/job_2026_12_15_kv_cache_quant/9x16.es.mp4',
        },
      ],
      deterministic_scene_hash: 'sha256:3c94e7a10b2d4f8c',
    },
  },
] as const

export type VoiceModelKey = 'f5-tts' | 'styletts2' | 'indextts-2.5-pro'

export interface AudioSampleSpec {
  key: VoiceModelKey
  displayName: string
  checkpointNote: Record<Locale, string>
  paths: Record<Locale, string>
}

export const AUDIO_SAMPLES: readonly AudioSampleSpec[] = [
  {
    key: 'f5-tts',
    displayName: 'F5-TTS',
    checkpointNote: {
      en: 'Flow-matching · transcripts.tsv checkpoint',
      es: 'Flow-matching · checkpoint transcripts.tsv',
    },
    paths: {
      en: '/samples/audio/f5-tts-en.wav',
      es: '/samples/audio/f5-tts-es.wav',
    },
  },
  {
    key: 'styletts2',
    displayName: 'StyleTTS2',
    checkpointNote: {
      en: 'Style diffusion · prosody-controlled checkpoint',
      es: 'Difusión de estilo · checkpoint con control prosódico',
    },
    paths: {
      en: '/samples/audio/styletts2-en.wav',
      es: '/samples/audio/styletts2-es.wav',
    },
  },
  {
    key: 'indextts-2.5-pro',
    displayName: 'IndexTTS-2.5-Pro',
    checkpointNote: {
      en: 'Autoregressive · bilingual speaker identity',
      es: 'Autorregresivo · identidad vocal bilingüe',
    },
    paths: {
      en: '/samples/audio/indextts-2.5-pro-en.wav',
      es: '/samples/audio/indextts-2.5-pro-es.wav',
    },
  },
] as const

export type VideoAspectKey = '16:9' | '9:16'

export interface VideoSampleSpec {
  aspect: VideoAspectKey
  resolution: string
  fps: number
  src: string
  manifestPreview: string
}

export const VIDEO_SAMPLES: Record<VideoAspectKey, VideoSampleSpec> = {
  '16:9': {
    aspect: '16:9',
    resolution: '1920x1080',
    fps: 30,
    src: '/samples/video/longform-16x9.mp4',
    manifestPreview: 'scene_manifest.16x9.json -> Composition: TechnicalExplainerLandscape',
  },
  '9:16': {
    aspect: '9:16',
    resolution: '1080x1920',
    fps: 30,
    src: '/samples/video/shortform-9x16.mp4',
    manifestPreview: 'scene_manifest.9x16.json -> Composition: TechnicalExplainerVertical',
  },
}
