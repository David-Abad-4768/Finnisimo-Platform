export type ApiPresetId =
  | 'promo-9x16'
  | 'documentary-16x9'
  | 'product-bilingual'

export type CodeTab = 'curl' | 'typescript' | 'python'

export interface ApiPresetSpec {
  id: ApiPresetId
  endpoint: string
  formatBadge: string
  requestBody: Record<string, unknown>
  responseBody: Record<string, unknown>
}

export const API_PRESETS: readonly ApiPresetSpec[] = [
  {
    id: 'promo-9x16',
    endpoint: 'POST https://api.softfinn.cloud/v1/videos/generate',
    formatBadge: '9:16 · 1080x1920',
    requestBody: {
      use_case: 'promotional_campaign',
      format: '9:16',
      resolution: '1080x1920',
      language: 'es',
      topic: 'Lanzamiento de infraestructura cloud para equipos de producto',
      model_routing: {
        research: 'gemini-neon',
        editorial: 'claude',
        verification: 'gemini-carbon',
      },
      voice_profile: {
        engine: 'softfinn-custom-es',
        cadence: 'editorial_commercial',
        loudness_lufs: -16.0,
      },
      brand_kit: {
        primary_color: '#2E7BFF',
        typography: 'Inter',
        safe_zone: 'reels_tiktok_shorts',
      },
      webhook_url: 'https://client.example.com/webhooks/finnisimo',
    },
    responseBody: {
      job_id: 'vid_01JMRB4K9W2E7N5Q8T1V3X6Z0P',
      status: 'queued',
      estimated_pipeline: ['research', 'editorial_audit', 'voice_synthesis', 'render'],
      deliverables: [
        {
          aspect: '9:16',
          locale: 'es',
          codec: 'h264_mp4',
          target_channels: ['Instagram Reels', 'TikTok', 'YouTube Shorts'],
        },
      ],
      webhook_events: ['video.audit.passed', 'video.render.completed'],
    },
  },
  {
    id: 'documentary-16x9',
    endpoint: 'POST https://api.softfinn.cloud/v1/videos/generate',
    formatBadge: '16:9 · 1920x1080',
    requestBody: {
      use_case: 'ai_assisted_documentary',
      format: '16:9',
      resolution: '1920x1080',
      language: 'en',
      topic: 'How submarine fiber cables carry transcontinental AI inference traffic',
      chapters: 5,
      model_routing: {
        research: 'gemini-hydrogen',
        editorial: 'claude',
        verification: 'mistral',
      },
      voice_profile: {
        engine: 'softfinn-custom-en',
        cadence: 'documentary_narrator',
        word_alignment: true,
      },
      visual_policy: {
        rendering_mode: 'deterministic_motion_graphics',
        fact_check_gate: 'strict',
      },
      webhook_url: 'https://studio.example.com/hooks/video-ready',
    },
    responseBody: {
      job_id: 'vid_01JMRB9P2R4C8M1L6H9D3F5W7Y',
      status: 'queued',
      estimated_pipeline: ['research', 'editorial_audit', 'voice_synthesis', 'render'],
      deliverables: [
        {
          aspect: '16:9',
          locale: 'en',
          codec: 'h264_mp4',
          chapters_manifest: true,
          subtitles: ['vtt', 'word_json'],
        },
      ],
      webhook_events: ['video.audit.passed', 'video.render.completed'],
    },
  },
  {
    id: 'product-bilingual',
    endpoint: 'POST https://api.softfinn.cloud/v1/videos/generate',
    formatBadge: '16:9 + 9:16 · EN/ES',
    requestBody: {
      use_case: 'bilingual_product_explainer',
      format: ['16:9', '9:16'],
      language: ['en', 'es'],
      topic: 'Real-time payment reconciliation API walkthrough for fintech teams',
      model_routing: {
        research: 'gemini-neon',
        editorial: 'claude',
        verification: 'gemini-carbon',
      },
      voice_profile: {
        speaker_identity: 'softfinn-bilingual-01',
        preserve_technical_terms: true,
      },
      webhook_url: 'https://app.example.com/api/finnisimo/callback',
    },
    responseBody: {
      job_id: 'vid_01JMRBG1A7S3K9U2V4X8N0P6QE',
      status: 'queued',
      estimated_pipeline: ['research', 'editorial_audit', 'voice_synthesis', 'render'],
      deliverables: [
        { aspect: '16:9', locale: 'en', codec: 'h264_mp4' },
        { aspect: '16:9', locale: 'es', codec: 'h264_mp4' },
        { aspect: '9:16', locale: 'en', codec: 'h264_mp4' },
        { aspect: '9:16', locale: 'es', codec: 'h264_mp4' },
      ],
      webhook_events: ['video.audit.passed', 'video.render.completed'],
    },
  },
] as const

export function formatApiSnippet(preset: ApiPresetSpec, tab: CodeTab): string {
  const jsonBody = JSON.stringify(preset.requestBody, null, 2)

  if (tab === 'curl') {
    return `curl -X POST https://api.softfinn.cloud/v1/videos/generate \\
  -H "Authorization: Bearer $FINNISIMO_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '${jsonBody}'`
  }

  if (tab === 'typescript') {
    const indented = jsonBody
      .split('\n')
      .map((line, i) => (i === 0 ? line : `    ${line}`))
      .join('\n')

    return `const response = await fetch("https://api.softfinn.cloud/v1/videos/generate", {
  method: "POST",
  headers: {
    "Authorization": \`Bearer \${process.env.FINNISIMO_API_KEY}\`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify(${indented}),
});

const job = await response.json();`
  }

  const pyBody = jsonBody
    .replace(/\btrue\b/g, 'True')
    .replace(/\bfalse\b/g, 'False')
    .replace(/\bnull\b/g, 'None')
    .split('\n')
    .map((line, i) => (i === 0 ? line : `    ${line}`))
    .join('\n')

  return `import os
import httpx

response = httpx.post(
    "https://api.softfinn.cloud/v1/videos/generate",
    headers={"Authorization": f"Bearer {os.environ['FINNISIMO_API_KEY']}"},
    json=${pyBody},
    timeout=30.0,
)

job = response.json()`
}
