import type { TranslationDictionary } from '@/i18n/types'

export const en: TranslationDictionary = {
  meta: {
    siteName: 'finnisimo-platform',
    organization: 'SoftFinn',
    tagline: 'Programmatic video production and Developer APIs',
  },
  nav: {
    overview: 'Product',
    deployment: 'Deployment',
    architecture: 'Architecture',
    research: 'Research',
    github: 'GitHub',
    toggleThemeToDark: 'Switch to dark mode',
    toggleThemeToLight: 'Switch to light mode',
    languageLabel: 'Select language',
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
  },
  hero: {
    eyebrow: 'SOFTFINN · FINNISIMO PLATFORM',
    headline:
      "Programmatic video production and APIs for AI-assisted videos that don't look AI-generated.",
    subheadline:
      'finnisimo-platform is SoftFinn’s commercial production engine and Developer API for promotional videos, AI-assisted documentaries, and multi-format brand media (16:9 & 9:16)—deployed either through SoftFinn Cloud API or 100% locally on your own private GPU infrastructure.',
    primaryCta: 'Try Video API Sandbox',
    secondaryCta: 'Explore Cloud vs. On-Prem',
    deployQuickLabel: 'Target Runtime',
    deployCloudTab: 'Cloud API',
    deployLocalTab: 'Local / On-Premise',
    deployCloudReadout:
      'POST api.softfinn.cloud/v1/videos/generate -> Signed S3/MinIO MP4 + Webhook delivery',
    deployLocalReadout:
      'docker compose --profile cuda-local up -> Private VPC · Zero Data Leakage · Local CUDA GPUs',
    specTiles: [
      {
        kicker: 'MULTI-MODEL AI',
        value: 'Gemini (Neon · Hydrogen · Carbon) · Claude · Mistral',
      },
      {
        kicker: 'SOVEREIGN DEPLOY',
        value: 'Cloud REST API or 100% Local On-Premise GPU',
      },
      {
        kicker: 'BROADCAST FORMATS',
        value: '16:9 Documentaries & 9:16 Commercial Reels',
      },
      {
        kicker: 'PROPRIETARY AUDIO',
        value: 'Local F5-TTS · StyleTTS2 · WhisperX Sync',
      },
    ],
    studioStageLabel: 'TACTICAL STUDIO MONITOR · REMOTION COMPOSITOR',
    studioLiveBadge: '30.00 FPS · WORD-SYNCED',
    formatDocumentary: '16:9 Documentary',
    formatPromo: '9:16 Commercial Reel',
    playLabel: 'Play preview',
    pauseLabel: 'Pause preview',
    restartLabel: 'Restart timeline',
    timelineLabel: 'Scrub timeline',
    attributionPrefix: 'Active frame stack',
  },
  deployment: {
    eyebrow: '// SEC.02 — DEPLOYMENT_SOVEREIGNTY',
    heading: 'Flexible Deployment & Full IP Protection: Cloud API or Self-Hosted On-Premise.',
    description:
      'Deploy SoftFinn’s video production engine where your security posture requires—either as a zero-ops REST API or installed inside your private VPC, air-gapped studio server, or local NVIDIA CUDA workstations.',
    switchLabel: 'Deployment architecture',
    cloudTab: 'Cloud API (Quickstart)',
    localTab: 'Local On-Premise (Docker / CUDA)',
    cloudOption: {
      badge: 'OPTION A · MANAGED CLOUD',
      title: 'SoftFinn Managed Cloud API',
      subtitle: 'Zero infrastructure management · REST API + Webhooks',
      statusBadge: 'MANAGED_CLOUD: REST + WEBHOOKS',
      summary:
        'Plug directly into POST /v1/videos/generate for automated promotional campaigns, product explainers, and bilingual brand media with automatic horizontal scaling.',
      points: [
        {
          title: 'Single-Endpoint Integration',
          detail:
            'Trigger multi-model research, voice narration, and 16:9 / 9:16 rendering from any backend or CI workflow.',
        },
        {
          title: 'Signed Webhooks & S3 Delivery',
          detail:
            'Receive cryptographic webhook events on audit completion and immutable MP4 links ready for distribution.',
        },
        {
          title: 'Elastic Multi-Format Rendering',
          detail:
            'Scale concurrent 9:16 vertical ad variants and 16:9 chapters without managing local GPU fleets.',
        },
        {
          title: 'Built-In Brand Kits',
          detail:
            'Lock typography, safe-zone layouts, and color tokens per workspace across English and Spanish.',
        },
      ],
      codeTitle: 'Cloud API · Quickstart Request',
    },
    localOption: {
      badge: 'OPTION B · SOVEREIGN EDITION',
      title: 'Local / On-Premise Sovereign Edition',
      subtitle: 'Install inside your private VPC, studio servers, or local CUDA GPUs',
      statusBadge: 'DATA_BOUNDARY: 100% PRIVATE',
      summary:
        'Built for maximum project privacy and intellectual property protection. Run the complete Docker / Kubernetes stack inside your own network perimeter.',
      points: [
        {
          title: 'Zero Data Leakage',
          detail:
            'Unreleased product launches, confidential scripts, brand kits, and proprietary documentary footage never leave your network.',
        },
        {
          title: 'Local Voice & Alignment Sovereignty',
          detail:
            'Run fine-tuned F5-TTS, StyleTTS2, IndexTTS-2.5-Pro, WhisperX, and Remotion 100% locally on dedicated GPUs with private MinIO and Apache Kafka.',
        },
        {
          title: 'Hybrid or Air-Gapped LLM Control',
          detail:
            'Route frontier cloud APIs (Gemini, Claude, Mistral) over private enterprise endpoints or keep sensitive editorial passes strictly local.',
        },
        {
          title: 'Full Brand & Audit Ownership',
          detail:
            'Deterministic Remotion code templates and audit trails remain versioned inside your organization’s own Git repositories.',
        },
      ],
      codeTitle: 'Local On-Premise · Docker Compose + Private CUDA Stack',
    },
    copyButton: 'Copy',
    copiedButton: 'Copied',
  },
  techStack: {
    eyebrow: '// SEC.04 — CORE_TECHNOLOGY_STACK',
    heading: 'Powered by production AI models, GPU compute, and deterministic rendering.',
    description:
      'Every stage of finnisimo-platform runs on proven, auditable engineering infrastructure—from frontier model orchestration and local CUDA voice pipelines to .NET Aspire services and frame-accurate Remotion rendering.',
    filterAll: 'All',
    filterAriaLabel: 'Filter technology stack pillar',
  },
  solutions: {
    eyebrow: '// SEC.01 — COMMERCIAL_SOLUTIONS',
    heading: 'Production formats and B2B video infrastructure built by SoftFinn.',
    description:
      'Commission finished broadcast-ready brand media or embed the entire rendering engine through REST APIs and webhooks.',
    deliverableLabel: 'Primary deliverable',
    scopeLabel: 'Production scope',
    items: [
      {
        index: '01 · COMMERCIAL',
        title: 'Promotional & Brand Videos',
        subtitle: 'Product launches, paid social spots, and corporate reels',
        deliverable: 'Ready-to-publish 9:16 vertical ads and 16:9 brand films',
        description:
          'Automated promotional spots locked to exact brand typography, controlled palettes, crisp motion graphics, and natural EN/ES voiceovers—without generative shimmer or warped text.',
        formats: ['9:16 Reels / TikTok / Shorts', '16:9 Brand Spots', 'Brand Kits'],
      },
      {
        index: '02 · DOCUMENTARY',
        title: 'AI-Assisted Documentaries',
        subtitle: 'Long-form researched storytelling backed by cross-model audits',
        deliverable: 'Chaptered 16:9 documentaries with verified citations and synced captions',
        description:
          'Structured long-form journalism and technical documentaries researched live, fact-checked across Gemini, Claude, and Mistral, and narrated with calm documentary cadence.',
        formats: ['16:9 Long-Form', 'Multi-Model Fact-Check', 'Chaptered Pacing'],
      },
      {
        index: '03 · DEVELOPER API',
        title: 'Programmatic Video Generation API',
        subtitle: 'REST endpoints and signed webhooks for agencies, startups, and media platforms',
        deliverable: 'Asynchronous MP4 jobs delivered via S3-compatible URLs and webhooks',
        description:
          'Trigger SoftFinn’s research, editorial audit, custom voice synthesis, and deterministic rendering pipeline directly from your own backend with typed JSON contracts.',
        formats: ['POST /v1/videos/generate', 'Signed Webhooks', 'Bilingual EN/ES'],
      },
    ],
  },
  examples: {
    eyebrow: '// SEC.03 — LIVE_PRODUCTION_OUTPUTS',
    heading: 'Real Remotion productions alongside our interactive multi-format studio.',
    description:
      'Inspect real widescreen 16:9 renders, six vertical 9:16 Remotion compositions derived from audited hardware scripts, and interactive commercial storyboard simulations with synchronized word captions.',
    filterAll: 'All Studio Outputs',
    filterLong: 'Long-Form (16:9)',
    filterShorts: 'Vertical Shorts (6)',
    filterSimulator: 'Interactive Simulator',
    longSectionTitle: 'Real Long-Form Remotion Productions (16:9)',
    longSectionSubtitle:
      'Widescreen 2560×1440 @ 60 fps technical productions compiled end-to-end from audited research, custom voice synthesis, and WhisperX word alignment.',
    longChaptersLabel: 'Jump to chapter',
    longPlayOverlay: 'Play 2K 60fps Master',
    longSourceSpecNote: 'Cross-format manifest architecture paired with the 6-part vertical suite below.',
    shortsSectionTitle: 'Vertical Shorts Suite (9:16 · 6 Remotion Compositions)',
    shortsSectionSubtitle:
      'Six independent 1440×2560 vertical compositions compiled from the same verified research graph for YouTube Shorts, TikTok, and Instagram Reels.',
    shortsCompositionBadge: 'REMOTION 9:16 COMPOSITION',
    shortsScenesUnit: 'scenes',
    simulatorSectionTitle: 'Interactive Storyboard & Voice Waveform Simulator',
    simulatorSectionSubtitle:
      'Switch between vertical ad spots, documentaries, and bilingual API campaigns with live synced captions and audio waveform scrubbing.',
    playLabel: 'Play',
    pauseLabel: 'Pause',
    muteLabel: 'Mute',
    unmuteLabel: 'Unmute',
    audioTrackLabel: 'Audio narration track',
    soundOnLabel: 'Cue audio on',
    soundOffLabel: 'Cue audio muted',
    waveformLabel: 'Synthesized voice waveform',
    interactiveCanvasBadge: 'INTERACTIVE STORYBOARD REEL',
    cases: {
      'launch-ad': {
        badge: '9:16 Vertical · 15s',
        title: 'Promotional Launch Ad',
        subtitle: 'High-tempo brand commercial with locked typography',
        description:
          'Engineered for Reels, TikTok, and Shorts with strict safe-zone margins, brand color fidelity, and word-synced hooks.',
      },
      'tech-doc': {
        badge: '16:9 Widescreen · Chapter',
        title: 'AI-Assisted Tech Documentary',
        subtitle: 'Calm documentary pacing backed by cited facts',
        description:
          'Researched and audited across Gemini Hydrogen, Claude, and Mistral with archival data callouts and crisp lower-thirds.',
      },
      'bilingual-api': {
        badge: '16:9 + 9:16 · EN / ES',
        title: 'API-Generated Client Campaign',
        subtitle: 'Single API call outputting localized EN & ES broadcasts',
        description:
          'Demonstrates one structured brief compiling four synchronized deliverables while preserving technical identifiers and voice timbre.',
      },
    },
  },
  apiExplorer: {
    eyebrow: '// SEC.05 — VIDEO_API_SANDBOX',
    heading: 'Test multi-model video generation live in the browser.',
    description:
      'Pick a commercial preset, inspect the cURL, TypeScript, or Python request, and run a simulated pipeline execution stream to observe model routing, voice synthesis, and webhook delivery.',
    presetListLabel: 'Commercial API presets',
    requestLabel: 'Request · POST /v1/videos/generate',
    responseLabel: 'Webhook & Deliverable Payload',
    streamLabel: 'Live Pipeline Execution Stream',
    runButton: 'Run Generation',
    runningButton: 'Executing pipeline…',
    rerunButton: 'Run Again',
    previewOutputButton: 'Preview in Studio Player',
    idleHint:
      'Click "Run Generation" to stream real-time Kafka stage transitions and receive a signed job response.',
    completedBadge: '200 OK · WEBHOOK DELIVERED',
    copyButton: 'Copy',
    copiedButton: 'Copied',
    presets: {
      'promo-9x16': {
        title: 'Promotional Spot (9:16)',
        subtitle: 'Vertical social campaign · Spanish voice profile',
        summary:
          'Generates a 1080×1920 promotional spot locked to Reels, TikTok, and Shorts safe zones with brand typography and commercial cadence.',
      },
      'documentary-16x9': {
        title: 'AI Documentary (16:9)',
        subtitle: 'Chaptered long-form · Strict cross-model audit',
        summary:
          'Routes live research via Gemini Hydrogen, narrative structure via Claude, and factual auditing via Mistral before rendering 1920×1080.',
      },
      'product-bilingual': {
        title: 'Bilingual Explainer (EN/ES)',
        subtitle: 'Dual-aspect (16:9 + 9:16) · Shared speaker identity',
        summary:
          'Compiles one audited product brief into four synchronized MP4 deliverables across English and Spanish.',
      },
    },
  },
  antiAi: {
    eyebrow: '// SEC.06 — SIGNAL_VS_NOISE',
    heading: 'Side-by-side comparison against generic AI video generators.',
    description:
      'Toggle each discipline to inspect why single-prompt AI video tools fail commercial standards—and how finnisimo-platform solves each failure mode deterministically.',
    modeCompare: 'Split View',
    modeGeneric: 'Generic AI',
    modePlatform: 'finnisimo-platform',
    items: [
      {
        id: 'script',
        index: '01 · SCRIPT & ACCURACY',
        tabLabel: 'Script & Fact Accuracy',
        title: 'Multi-Model Audit Loop vs. Single-Prompt Hallucinations',
        subtitle: 'Gemini Neon / Hydrogen / Carbon + Claude + Mistral verification',
        genericLabel: 'Generic AI Video Tool',
        genericDetail:
          'Single-prompt generation recycles hollow phrasing and fabricates figures with no verifiable source chain.',
        genericSampleHeadline: '"Discover the future of fast fiber cables today!"',
        genericSampleBody:
          'Unverified stat: "Submarine cables carry 99.99% of data at 500x speed." Generic tone, zero citations, hallucinated multiplier.',
        genericIssues: ['No primary source retrieval', 'Single-model blind spots', 'Cliché marketing filler'],
        platformLabel: 'finnisimo-platform',
        platformDetail:
          'Separates live research (Gemini Neon / Hydrogen), editorial drafting (Claude), and independent factual auditing (Gemini Carbon / Mistral) before media compute runs.',
        platformSampleHeadline: '"Submarine optical links carry intercontinental inference traffic."',
        platformSampleBody:
          'Source verified against TeleGeography + IEEE dossier. Audit report logs 14/14 checked claims before audio synthesis triggers.',
        platformProofs: ['Cross-model verification gate', 'Immutable research dossier', 'Explicit claim audit log'],
        tags: ['Gemini Neon / Hydrogen / Carbon', 'Claude', 'Mistral'],
      },
      {
        id: 'voice',
        index: '02 · VOICE & CADENCE',
        tabLabel: 'Voice & Cadence',
        title: 'Local Fine-Tuned Bilingual Voices vs. Robotic Stock TTS',
        subtitle: 'F5-TTS, StyleTTS2, IndexTTS-2.5-Pro + WhisperX millisecond sync',
        genericLabel: 'Generic AI Video Tool',
        genericDetail:
          'Recognizable stock voices flatten pacing, mispronounce technical identifiers, and drift off-sync with captions.',
        genericSampleHeadline: 'Stock Cloud Voice · Flat Prosody',
        genericSampleBody:
          'Mispronounces "Remotion" and "MinIO"; caption chunks lag 450ms behind speech on bilingual transitions.',
        genericIssues: ['Identifiable stock timbre', 'Per-character cloud lock-in', 'Heuristic caption drift'],
        platformLabel: 'finnisimo-platform',
        platformDetail:
          'Synthesizes bilingual EN/ES narration using custom locally fine-tuned checkpoints paired with WhisperX forced phoneme alignment.',
        platformSampleHeadline: 'Custom EN/ES Checkpoint · -16 LUFS Studio Master',
        platformSampleBody:
          'Consistent speaker identity across English and Spanish with exact start_ms/end_ms word spans driving visual cues.',
        platformProofs: ['F5-TTS / StyleTTS2 / IndexTTS-2.5-Pro', 'WhisperX forced alignment', 'Unified EN/ES speaker identity'],
        tags: ['F5-TTS', 'StyleTTS2', 'IndexTTS-2.5-Pro', 'WhisperX'],
      },
      {
        id: 'visuals',
        index: '03 · VISUAL INTEGRITY',
        tabLabel: 'Visual Integrity',
        title: 'Deterministic Remotion Frames vs. Warped Diffused Video',
        subtitle: 'Frame-accurate typography, brand geometry, and clean motion',
        genericLabel: 'Generic AI Video Tool',
        genericDetail:
          'Pixel-diffusion video melts on-screen text, flickers between frames, and breaks brand color and layout specifications.',
        genericSampleHeadline: 'Unstable Diffusion Pixels',
        genericSampleBody:
          'Garbled chart labels ("S0FTF1NN"), shifting aspect crop, and unreadable micro-typography on mobile screens.',
        genericIssues: ['Melting on-screen text', 'Temporal frame flickering', 'Broken brand geometry'],
        platformLabel: 'finnisimo-platform',
        platformDetail:
          'Renders every frame programmatically via Remotion from typed scene manifests, ensuring broadcast-sharp typography and exact 16:9 / 9:16 composition.',
        platformSampleHeadline: 'Deterministic 30 fps React-to-MP4 Compositor',
        platformSampleBody:
          'Exact #19295A / #2E7BFF brand tokens, crisp vector charts, and bit-reproducible scene hashes across both aspect ratios.',
        platformProofs: ['Remotion frame compositor', 'Exact brand typography', '16:9 & 9:16 safe zones'],
        tags: ['Remotion', '1920×1080 & 1080×1920', 'Deterministic'],
      },
    ],
  },
  company: {
    eyebrow: '// SEC.07 — FOUNDER_&_ORIGIN',
    heading: 'Engineered by SoftFinn in Mexico.',
    founderLabel: 'Founder & Software Engineer',
    founderName: 'Jonathan David Abad Estrada',
    founderRole: 'Founder of SoftFinn & Creator of finnisimo-platform',
    originLabel: 'Origin',
    originValue: 'Software Engineer · Mexico',
    educationLabel: 'University',
    educationValue: 'Jala University Alumni',
    founderNoteLabel: 'Engineering ethos',
    founderNote:
      'From Mexico, SoftFinn builds sovereign AI-assisted video infrastructure and developer APIs for global media teams, agencies, and startups—combining frontier model orchestration, owned bilingual voices, and deterministic broadcast rendering.',
    contactHeading: 'Direct Technical & Commercial Contact',
    emailLabel: 'Official Email',
    phoneLabel: 'Phone / WhatsApp (Mexico)',
    githubLabel: 'GitHub',
    socialChannelsLabel: 'Official Social Channels',
    websitesLabel: 'Websites',
    whatsappAction: 'WhatsApp',
    callAction: 'Call',
    copyAction: 'Copy',
    copiedAction: 'Copied',
    architectureLinkLabel: 'Inspect internal Kafka / MinIO architecture',
    researchLinkLabel: 'Read local voice & alignment research notes',
  },
  pipeline: {
    eyebrow: '01 · Interactive Pipeline Inspector',
    heading: 'Five decoupled stages from retrieval to deterministic frame output.',
    description:
      'Select any stage to inspect its runtime stack, MinIO artifact contract, failure isolation boundary, and wire-level Kafka event schema.',
    stageListLabel: 'Pipeline stages',
    stackLabel: 'Runtime stack',
    runtimeLabel: 'Execution plane',
    kafkaTopicLabel: 'Kafka topic',
    minioContractLabel: 'MinIO artifact contract',
    rationaleLabel: 'Engineering rationale',
    failurePolicyLabel: 'Isolation & retry contract',
    payloadLabel: 'Kafka event payload',
    copyButton: 'Copy JSON',
    copiedButton: 'Copied',
    stages: {
      research: {
        stepLabel: 'Stage 01',
        title: 'Automated Research & Synthesis',
        shortName: 'Research & Synthesis',
        runtimeLabel: 'Cloud API · Python Worker',
        summary:
          'Retrieves primary technical documentation via Tavily and compiles structured bilingual draft scripts with gemini-3.5-flash-lite.',
        rationale:
          'Separating web retrieval from script synthesis preserves source URLs and raw excerpts inside an immutable research dossier. Downstream stages never re-query the web; every claim remains traceable to the exact snapshot collected at job start.',
        artifactDescription:
          'Writes source dossiers and structured JSON script drafts (EN/ES) keyed by job_id and SHA-256 content digest.',
        failurePolicy:
          'Idempotent job_id key; exponential backoff on rate limits before routing exhausted jobs to pipeline.research.dlq.',
      },
      audit: {
        stepLabel: 'Stage 02',
        title: 'Independent Editorial & Factual Audit',
        shortName: 'Factual Audit Gate',
        runtimeLabel: 'Cloud API · Cross-Model Verifier',
        summary:
          'Audits every factual claim, formula, and structural transition using mistral-medium-2604 before downstream GPU or render compute is allocated.',
        rationale:
          'Using a distinct model family for verification breaks single-model blind spots. Scripts that contain unsupported claims are patched with explicit flags or rejected before TTS inference and video rendering burn compute.',
        artifactDescription:
          'Publishes verified scripts and a structured audit_report.json detailing flagged claims, applied revisions, and approval verdict.',
        failurePolicy:
          'Hard gate: rejected scripts emit to pipeline.audit.rejected for human or re-research inspection; downstream stages never trigger.',
      },
      synthesis: {
        stepLabel: 'Stage 03',
        title: 'Local Fine-Tuned Voice Synthesis',
        shortName: 'Local Neural TTS',
        runtimeLabel: 'Local CUDA · PyTorch GPU Worker',
        summary:
          'Generates bilingual EN/ES narration stems using locally fine-tuned F5-TTS, StyleTTS2, and IndexTTS-2.5-Pro checkpoints trained on custom transcripts.tsv datasets.',
        rationale:
          'Running open-weights TTS checkpoints on local GPU infrastructure removes per-character API pricing, prevents silent vendor voice changes, and preserves consistent bilingual speaker identity across long-form and short-form releases.',
        artifactDescription:
          'Stores normalized 24 kHz mono PCM WAV stems loudness-matched to -16 LUFS for deterministic downstream mixing.',
        failurePolicy:
          'GPU OOM and vocoder anomalies trigger bounded retries with deterministic seed logging; failed utterances isolate cleanly per segment.',
      },
      alignment: {
        stepLabel: 'Stage 04',
        title: 'Forced Word-Level Alignment',
        shortName: 'WhisperX Alignment',
        runtimeLabel: 'Local CUDA · Forced Aligner',
        summary:
          'Aligns synthesized audio stems against audited script tokens via WhisperX to emit millisecond-accurate word boundaries.',
        rationale:
          'Heuristic caption timing drifts on technical jargon, code identifiers, and bilingual transitions. Forced phoneme-level alignment produces exact start_ms and end_ms spans that drive visual scene cuts, syntax callouts, and kinetic typography deterministically.',
        artifactDescription:
          'Writes per-locale word timestamp arrays with confidence scores and visual cue triggers bound to audited script IDs.',
        failurePolicy:
          'Low-confidence spans below threshold emit alignment warnings without corrupting JSON structure; alignment jobs can replay without re-running TTS.',
      },
      render: {
        stepLabel: 'Stage 05',
        title: 'Deterministic Programmatic Video Rendering',
        shortName: 'Remotion Render',
        runtimeLabel: 'Node.js / Chromium · Render Worker',
        summary:
          'Consumes scene manifests, MinIO WAV stems, and WhisperX alignment JSON inside Remotion to render repeatable 16:9 and 9:16 H.264 outputs.',
        rationale:
          'Technical explainers require crisp code typography, exact architecture diagrams, and frame-accurate pacing—areas where end-to-end generative video models still produce illegible artifacts. Treating video as a pure function of typed JSON props guarantees bit-reproducible visual layouts.',
        artifactDescription:
          'Outputs 1920x1080 (YouTube) and 1080x1920 (Shorts, Reels, TikTok, Facebook) MP4 artifacts alongside a deterministic scene hash.',
        failurePolicy:
          'Stateless frame composition allows chunked retries and re-renders from MinIO artifacts without touching upstream LLM or TTS stages.',
      },
    },
  },
  decisions: {
    eyebrow: '02 · Architectural Decisions',
    heading: 'Why a hybrid cloud-and-local topology.',
    description:
      'Each boundary in finnisimo-platform reflects an explicit engineering tradeoff between verification accuracy, recurring compute cost, and visual determinism.',
    problemLabel: 'Constraint',
    decisionLabel: 'Design decision',
    tradeoffLabel: 'Accepted tradeoff',
    items: [
      {
        index: 'ADR-01',
        title: 'Separation of generation and verification',
        subtitle: 'Cross-model audit gate before media compute',
        problem:
          'Single-pass LLM script generation introduces subtle technical inaccuracies—wrong complexity bounds, misstated APIs, or ungrounded numbers—that become expensive once narrated and rendered.',
        decision:
          'Decouple drafting (Tavily + gemini-3.5-flash-lite) from verification (mistral-medium-2604) across distinct Kafka topics. No audio synthesis job is scheduled until the audit worker publishes an approval event.',
        tradeoff:
          'Adds one sequential LLM round-trip and extra schema validation logic, but eliminates wasted GPU synthesis and Chromium render cycles on flawed scripts.',
        components: ['Tavily', 'gemini-3.5-flash-lite', 'mistral-medium-2604', 'Apache Kafka'],
      },
      {
        index: 'ADR-02',
        title: 'Local open-weights voice fine-tuning',
        subtitle: 'Owned bilingual speaker checkpoints over cloud TTS APIs',
        problem:
          'Commercial cloud TTS APIs charge per character at scale, restrict fine-grained acoustic control over technical English/Spanish code-switching, and expose production identity to sudden model deprecations.',
        decision:
          'Curate an internal bilingual speech corpus indexed in transcripts.tsv and fine-tune F5-TTS, StyleTTS2, and IndexTTS-2.5-Pro on local CUDA hardware.',
        tradeoff:
          'Requires upfront dataset curation, alignment cleanup, and local GPU memory management, in exchange for zero marginal synthesis API cost and full checkpoint reproducibility.',
        components: ['F5-TTS', 'StyleTTS2', 'IndexTTS-2.5-Pro', 'transcripts.tsv'],
      },
      {
        index: 'ADR-03',
        title: 'Deterministic rendering over generative video',
        subtitle: 'Typed React compositions synchronized by WhisperX',
        problem:
          'Diffusion video generators cannot reliably render readable source code, consistent UI geometry, or synchronized multi-language captions across 16:9 and 9:16 aspect ratios.',
        decision:
          'Drive Remotion compositions directly from audited scene manifests and WhisperX millisecond word timestamps stored in MinIO. Every frame is computed deterministically from React and CSS.',
        tradeoff:
          'Limits visual grammar to programmatically authored components and templates, while guaranteeing razor-sharp typography, reproducible diffs, and exact audio-visual synchronization.',
        components: ['WhisperX', 'Remotion', 'MinIO', 'TypeScript'],
      },
    ],
  },
  readiness: {
    eyebrow: '06 · Engineering Status & Roadmap',
    heading: 'Current system state and upcoming infrastructure milestones.',
    statusColumnTitle: 'Operational status',
    milestonesColumnTitle: 'Next engineering milestones',
    statusItems: [
      {
        label: 'Hybrid pipeline prototype',
        state: 'OPERATIONAL',
        detail:
          'End-to-end Python workers connected over Apache Kafka and MinIO run locally and against cloud LLM APIs.',
      },
      {
        label: 'Custom bilingual TTS checkpoints',
        state: 'TRAINED',
        detail:
          'Initial fine-tuned checkpoints trained on curated EN/ES transcripts.tsv corpora across F5-TTS, StyleTTS2, and IndexTTS-2.5-Pro.',
      },
      {
        label: 'Quantitative latency & MOS suite',
        state: '[BENCHMARK_PENDING]',
        detail:
          'Standardized end-to-end throughput, word-alignment drift, and blind listening evaluation harness under construction.',
      },
    ],
    milestones: [
      {
        phase: 'M1',
        title: 'Distributed Remotion render workers',
        detail:
          'Partition long-form 16:9 timelines across stateless worker replicas pulling immutable stems and alignment JSON from MinIO.',
      },
      {
        phase: 'M2',
        title: 'Automated citation grounding verification',
        detail:
          'Bind every sentence in audited-scripts/ to byte-offset quotes inside raw-research/ dossiers with deterministic link validation.',
      },
      {
        phase: 'M3',
        title: 'Multi-speaker technical explainers',
        detail:
          'Extend transcripts.tsv schemas and Remotion layout primitives to coordinate two distinct bilingual voices in technical walkthroughs.',
      },
    ],
    linksHeading: 'SoftFinn · Mexico',
    contactLabel: 'Technical & commercial inquiries',
    footerNote:
      'finnisimo-platform is built by SoftFinn in Mexico. Commercial AI-assisted video engine, Developer API, and owned bilingual voice infrastructure.',
    architectureFooterLink: 'Architecture Spec',
  },
  architecturePage: {
    eyebrow: 'System Specification · /architecture',
    title: 'Event-Driven Topology, Pipeline Contracts & ADRs',
    lead: 'Complete internal systems specification for finnisimo-platform: the 5-stage execution topology, interactive Kafka event inspector, architectural decision records (ADR-01 to ADR-03), MinIO object hierarchy, and model execution matrix.',
    backToOverview: 'Back to product studio',
    flowLabel: 'End-to-end execution topology',
    flowNote:
      'Each boundary is decoupled by an Apache Kafka topic and an immutable MinIO object URI.',
    backboneValue: 'Apache Kafka (orchestration) · MinIO S3 (immutable artifacts)',
    topologyHeading: '03 · Apache Kafka Topic Topology',
    topologyIntro:
      'Every stage consumes a single immutable event contract, fetches inputs strictly from MinIO URIs, writes versioned outputs, and commits offsets only after object persistence succeeds.',
    kafkaTableHeaders: {
      topic: 'Topic',
      producerConsumer: 'Producer -> Consumer',
      dlq: 'Dead-letter topic',
      retry: 'Retry policy',
      guarantee: 'Delivery contract',
    },
    kafkaTopics: [
      {
        topic: 'pipeline.topic.requested',
        producer: 'API Gateway / Scheduler -> Research Worker',
        dlqTopic: 'pipeline.research.dlq',
        retryPolicy: '3x exponential backoff (5s, 20s, 60s)',
        guarantee: 'At-least-once · idempotent by job_id',
      },
      {
        topic: 'pipeline.research.completed',
        producer: 'Research Worker -> Audit Worker',
        dlqTopic: 'pipeline.audit.dlq',
        retryPolicy: '3x backoff on API 429/5xx',
        guarantee: 'At-least-once · SHA-256 dossier digest check',
      },
      {
        topic: 'pipeline.audit.approved',
        producer: 'Audit Worker -> Local TTS Worker',
        dlqTopic: 'pipeline.audio.dlq',
        retryPolicy: '2x retry on CUDA OOM / vocoder fault',
        guarantee: 'Gated · skipped on audit rejection',
      },
      {
        topic: 'pipeline.audio.synthesized',
        producer: 'Local TTS Worker -> WhisperX Worker',
        dlqTopic: 'pipeline.alignment.dlq',
        retryPolicy: '2x retry · deterministic model seed',
        guarantee: 'At-least-once · 24 kHz PCM stem verified',
      },
      {
        topic: 'pipeline.alignment.ready',
        producer: 'WhisperX Worker -> Remotion Worker',
        dlqTopic: 'pipeline.render.dlq',
        retryPolicy: '2x retry per composition target',
        guarantee: 'Idempotent output key per aspect & locale',
      },
      {
        topic: 'pipeline.render.completed',
        producer: 'Remotion Worker -> Webhook / Distribution',
        dlqTopic: 'pipeline.publish.dlq',
        retryPolicy: 'Manual replay supported from MinIO',
        guarantee: 'Terminal event · immutable MP4 URI',
      },
    ],
    storageHeading: '04 · MinIO Object Storage Layout',
    storageIntro:
      'MinIO serves as the single S3-compatible artifact plane. Kafka messages carry lightweight JSON metadata and object URIs—never binary audio or video payloads—keeping broker throughput predictable and enabling selective stage replay.',
    storageTableHeaders: {
      prefix: 'Bucket prefix',
      stage: 'Producing stage',
      format: 'Artifact format',
      retention: 'Mutability',
      contents: 'Stored artifacts',
    },
    minioBuckets: [
      {
        prefix: 'raw-research/',
        stage: 'Stage 01 · Research',
        contentType: 'application/json',
        immutability: 'Write-once per job_id',
        description:
          'Tavily search snapshots, extracted citations, and initial bilingual script drafts.',
      },
      {
        prefix: 'audited-scripts/',
        stage: 'Stage 02 · Audit',
        contentType: 'application/json',
        immutability: 'Versioned by revision_id',
        description:
          'Fact-checked EN/ES script JSON, claim verdicts, and mistral-medium-2604 audit reports.',
      },
      {
        prefix: 'audio-stems/',
        stage: 'Stage 03 · Voice TTS',
        contentType: 'audio/wav (PCM 16-bit)',
        immutability: 'Write-once per model+seed',
        description:
          'Loudness-normalized 24 kHz narration stems from F5-TTS, StyleTTS2, or IndexTTS-2.5-Pro.',
      },
      {
        prefix: 'alignments/',
        stage: 'Stage 04 · Alignment',
        contentType: 'application/json',
        immutability: 'Write-once per stem hash',
        description:
          'WhisperX word-level start_ms/end_ms timestamps, confidence scores, and cue bindings.',
      },
      {
        prefix: 'renders/',
        stage: 'Stage 05 · Remotion',
        contentType: 'video/mp4 (H.264 / AAC)',
        immutability: 'Content-addressed manifest',
        description:
          'Deterministic 16:9 (1920x1080) and 9:16 (1080x1920) final videos plus scene hashes.',
      },
    ],
    inventoryHeading: '05 · Model & Runtime Matrix',
    inventoryIntro:
      'Summary of every model and processing engine operating across the cloud API plane and local GPU infrastructure.',
    inventoryTableHeaders: {
      stage: 'Stage',
      model: 'Model / Engine',
      runtime: 'Runtime environment',
      responsibility: 'Responsibility',
      artifacts: 'Inputs -> Outputs',
    },
    modelInventory: [
      {
        component: '01 · Retrieval',
        modelId: 'Tavily Search API',
        runtime: 'Cloud API (HTTPS / Python)',
        role: 'Primary source discovery and document snippet extraction.',
        artifactIO: 'Topic brief -> raw-research/dossier.json',
      },
      {
        component: '01 · Synthesis',
        modelId: 'gemini-3.5-flash-lite',
        runtime: 'Cloud API (Google AI / Python)',
        role: 'Structured synthesis and bilingual EN/ES draft script generation.',
        artifactIO: 'dossier.json -> draft.{en,es}.json',
      },
      {
        component: '02 · Factual Audit',
        modelId: 'mistral-medium-2604',
        runtime: 'Cloud API (Mistral / Python)',
        role: 'Independent claim verification, formula checking, and editorial gating.',
        artifactIO: 'draft.json + dossier -> audited-scripts/script.json',
      },
      {
        component: '03 · Neural TTS',
        modelId: 'F5-TTS / StyleTTS2 / IndexTTS-2.5-Pro',
        runtime: 'Local CUDA / PyTorch GPU',
        role: 'Bilingual speaker narration using locally fine-tuned voice checkpoints.',
        artifactIO: 'script.{en,es}.json -> audio-stems/*.wav',
      },
      {
        component: '04 · Forced Alignment',
        modelId: 'WhisperX',
        runtime: 'Local CUDA / PyTorch GPU',
        role: 'Phoneme-guided forced alignment emitting millisecond word boundaries.',
        artifactIO: 'WAV stem + script -> alignments/words.json',
      },
      {
        component: '05 · Video Render',
        modelId: 'Remotion',
        runtime: 'Local Node.js / Headless Chromium / FFmpeg',
        role: 'Deterministic React-to-MP4 rendering for 16:9 and 9:16 compositions.',
        artifactIO: 'manifest + WAV + words.json -> renders/*.mp4',
      },
    ],
    observabilityHeading: 'Replayability & Failure Containment',
    observabilityItems: [
      {
        title: 'Stage-level deterministic replay',
        detail:
          'Because every stage reads exclusively from MinIO URIs referenced in Kafka events, engineers can re-run WhisperX alignment or Remotion rendering after a visual template update without re-invoking LLM APIs or TTS inference.',
      },
      {
        title: 'Strict schema validation at boundaries',
        detail:
          'Python workers validate incoming and outgoing payloads with Pydantic v2 before committing Kafka offsets. Malformed LLM outputs never propagate past Stage 02.',
      },
      {
        title: 'Benchmark instrumentation hooks',
        detail:
          'Each event envelope reserves monotonic timing fields and SHA-256 artifact digests so formal latency and cost metrics can populate directly once the [BENCHMARK_PENDING] evaluation suite completes.',
      },
    ],
  },
  researchPage: {
    eyebrow: 'Engineering Research Note · /research',
    title: 'Local Bilingual Voice Fine-Tuning & Deterministic Word-Level Alignment',
    lead: 'Technical notes on curating custom EN/ES speech datasets, evaluating F5-TTS, StyleTTS2, and IndexTTS-2.5-Pro on local CUDA hardware, and coupling WhisperX timestamps directly to Remotion scene props.',
    metadata: [
      { label: 'Organization', value: 'SoftFinn Engineering' },
      { label: 'System', value: 'finnisimo-platform' },
      { label: 'Dataset Manifest', value: 'transcripts.tsv' },
      { label: 'Evaluation Status', value: '[BENCHMARK_PENDING]' },
    ],
    tocLabel: 'Contents',
    backToOverview: 'Back to product studio',
    comparisonHeading: 'Evaluated Local TTS Architectures',
    comparisonIntro:
      'Three open-weights neural TTS families are maintained inside the local CUDA synthesis worker so narration quality, prosodic control, and bilingual stability can be compared against identical audited scripts.',
    comparisonHeaders: {
      model: 'Model',
      architecture: 'Acoustic mechanism',
      bilingual: 'EN/ES code-switching behavior',
      latency: 'Local GPU profile',
      eval: 'Objective / MOS score',
      role: 'Pipeline role',
    },
    comparisonRows: [
      {
        model: 'F5-TTS',
        architecture: 'Diffusion Transformer (DiT) flow matching',
        bilingual:
          'Strong zero-shot timbre fidelity; benefits from explicit EN/ES reference prompt matching per locale.',
        latencyProfile: 'Moderate VRAM; sensitive to NFE step count',
        benchmarkTag: '[BENCHMARK_PENDING]',
        primaryUse: 'Primary candidate for natural technical long-form narration',
      },
      {
        model: 'StyleTTS2',
        architecture: 'Style diffusion + adversarial SLMs',
        bilingual:
          'High prosodic expressiveness; requires careful G2P phoneme normalization for Spanish/English technical terms.',
        latencyProfile: 'Fast inference once checkpoints are warmed on CUDA',
        benchmarkTag: '[BENCHMARK_PENDING]',
        primaryUse: 'Controlled pacing and emphasis on structured script segments',
      },
      {
        model: 'IndexTTS-2.5-Pro',
        architecture: 'Autoregressive speech token modeling',
        bilingual:
          'Consistent speaker timbre across mixed technical vocabulary (e.g., English library names inside Spanish prose).',
        latencyProfile: 'Sequential decoding; predictable batching on single GPU',
        benchmarkTag: '[BENCHMARK_PENDING]',
        primaryUse: 'Bilingual consistency testing and short-form technical explainers',
      },
    ],
    sections: [
      {
        id: 'dataset-preparation',
        number: '01',
        heading: 'Dataset Curation & transcripts.tsv Normalization',
        paragraphs: [
          'Fine-tuning a reliable narrator depends more on transcript hygiene than raw audio hours. Technical and documentary scripts contain dense tokens—acronyms (GPU, S3, H.264), camelCase identifiers, version strings (gemini-3.5-flash-lite), and punctuation cues—that degrade acoustic alignment if left unnormalized during training.',
          'Each training utterance is stored as a mono 24 kHz PCM WAV segment paired with a tab-delimited row in transcripts.tsv. Audio segments are silence-trimmed with deterministic padding, loudness-normalized to -16 LUFS, and filtered to remove clipping, room resonance outliers, or breath artifacts that destabilize duration predictors.',
        ],
        codeCaption: 'Excerpt structure of transcripts.tsv used across local fine-tuning runs',
        codeBlock: `utterance_id\tlocale\taudio_path\tnormalized_text\tduration_sec
sf_en_0041\ten\twavs/sf_en_0041.wav\tApache Kafka decouples research synthesis from downstream rendering.\t4.18
sf_es_0042\tes\twavs/sf_es_0042.wav\tApache Kafka desacopla la síntesis de investigación del renderizado posterior.\t4.62
sf_es_0043\tes\twavs/sf_es_0043.wav\tWhisperX genera marcas de tiempo por palabra con precisión de milisegundos.\t4.85`,
      },
      {
        id: 'bilingual-identity',
        number: '02',
        heading: 'Preserving Bilingual EN/ES Speaker Identity',
        paragraphs: [
          'Publishing the same explainer or commercial campaign in both English and Spanish exposes a common failure mode in multilingual synthesis: speaker drift. Even when trained on the same human voice, models often shift pitch floor, speaking rate, or spectral warmth between languages.',
          'To constrain speaker drift, finnisimo-platform balances EN and ES utterance durations during fine-tuning, enforces shared reference audio statistics per checkpoint, and preserves technical identifiers phonetically rather than translating them. Spanish scripts retain canonical terms such as MinIO, WhisperX, and Remotion so bilingual viewers hear accurate engineering terminology.',
        ],
        bullets: [
          {
            label: 'Balanced phoneme coverage',
            detail:
              'Training splits track English and Spanish technical vocabulary jointly so code-switched tokens (for example, "bucket de MinIO" or "topic de Kafka") do not trigger sudden accent shifts.',
          },
          {
            label: 'Immutable reference prompts',
            detail:
              'Reference speaker clips are versioned alongside checkpoints in MinIO, ensuring identical timbre conditioning when a single segment is re-synthesized.',
          },
          {
            label: 'Deterministic post-processing',
            detail:
              'Every synthesized stem passes through the same FFmpeg loudness and high-pass filter chain before reaching WhisperX.',
          },
        ],
      },
      {
        id: 'model-tradeoffs',
        number: '03',
        heading: 'Tradeoffs Across F5-TTS, StyleTTS2, and IndexTTS-2.5-Pro',
        paragraphs: [
          'No single open-weights TTS architecture dominates across every dimension of narration. Flow-matching models like F5-TTS preserve vocal texture cleanly with modest fine-tuning data, whereas StyleTTS2 offers tighter control over sentence-level cadence when G2P frontends are properly configured for bilingual technical tokens.',
          'IndexTTS-2.5-Pro is evaluated alongside both models specifically for long-sentence stability and code-switched vocabulary. Because Stage 03 reads a uniform audited script contract and outputs a standard 24 kHz WAV stem, switching the active engine requires changing only a single worker configuration field—never downstream alignment or video code.',
        ],
      },
      {
        id: 'whisperx-remotion',
        number: '04',
        heading: 'Coupling WhisperX Timestamps to Remotion Scene Props',
        paragraphs: [
          'Once a stem is persisted to audio-stems/, Stage 04 runs WhisperX forced alignment against the exact audited script text. Rather than trusting free-form ASR transcription—which frequently misspells model names or flag names—forced alignment constrains the phoneme decoder to the known ground-truth words and outputs exact millisecond spans.',
          'Stage 05 loads the resulting alignments/words.{locale}.json directly into Remotion compositions. Each word span converts to an exact integer frame index via Math.round((start_ms / 1000) * fps), allowing code blocks, diagram highlights, and captions to advance synchronously on both 16:9 and 9:16 layouts.',
        ],
        codeCaption: 'WhisperX word-level span consumed as typed Remotion composition props',
        codeBlock: `{
  "job_id": "job_2026_12_15_kv_cache_quant",
  "fps": 30,
  "words": [
    { "word": "mistral-medium-2604", "start_ms": 1140, "end_ms": 2380, "frame_start": 34, "frame_end": 71 },
    { "word": "verifies",            "start_ms": 2410, "end_ms": 2910, "frame_start": 72, "frame_end": 87 },
    { "word": "every",               "start_ms": 2940, "end_ms": 3210, "frame_start": 88, "frame_end": 96 },
    { "word": "claim",               "start_ms": 3240, "end_ms": 3690, "frame_start": 97, "frame_end": 111 }
  ],
  "scene_triggers": [
    { "cue_id": "audit_gate_highlight", "trigger_word_index": 0, "frame": 34 }
  ]
}`,
      },
    ],
  },
}
