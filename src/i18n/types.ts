import type { ApiPresetId } from '@/data/apiPresets'
import type { CommercialCaseId } from '@/data/studioDemos'

export type Locale = 'en' | 'es'

export type StageId =
  | 'research'
  | 'audit'
  | 'synthesis'
  | 'alignment'
  | 'render'

export interface ProductWorkflowStep {
  step: string
  title: string
  detail: string
}

export interface CommercialSolution {
  index: string
  title: string
  subtitle: string
  deliverable: string
  description: string
  formats: readonly string[]
}

export interface ApiPresetCopy {
  title: string
  subtitle: string
  summary: string
}

export interface ContrastItem {
  id: 'script' | 'voice' | 'visuals'
  index: string
  tabLabel: string
  title: string
  subtitle: string
  genericLabel: string
  genericDetail: string
  genericSampleHeadline: string
  genericSampleBody: string
  genericIssues: readonly string[]
  platformLabel: string
  platformDetail: string
  platformSampleHeadline: string
  platformSampleBody: string
  platformProofs: readonly string[]
  tags: readonly string[]
}

export interface CommercialCaseCopy {
  badge: string
  title: string
  subtitle: string
  description: string
}

export interface LocalizedStageCopy {
  stepLabel: string
  title: string
  shortName: string
  runtimeLabel: string
  summary: string
  rationale: string
  artifactDescription: string
  failurePolicy: string
}

export interface ArchitecturalDecision {
  index: string
  title: string
  subtitle: string
  problem: string
  decision: string
  tradeoff: string
  components: readonly string[]
}

export interface ModelInventoryRow {
  component: string
  modelId: string
  runtime: string
  role: string
  artifactIO: string
}

export interface KafkaTopicSpec {
  topic: string
  producer: string
  dlqTopic: string
  retryPolicy: string
  guarantee: string
}

export interface MinioBucketSpec {
  prefix: string
  stage: string
  contentType: string
  immutability: string
  description: string
}

export interface ResearchSection {
  id: string
  number: string
  heading: string
  paragraphs: readonly string[]
  codeCaption?: string
  codeBlock?: string
  bullets?: readonly {
    label: string
    detail: string
  }[]
}

export interface VoiceModelComparison {
  model: string
  architecture: string
  bilingual: string
  latencyProfile: string
  benchmarkTag: string
  primaryUse: string
}

export interface TranslationDictionary {
  meta: {
    siteName: string
    organization: string
    tagline: string
  }
  nav: {
    overview: string
    deployment: string
    architecture: string
    research: string
    github: string
    toggleThemeToDark: string
    toggleThemeToLight: string
    languageLabel: string
    primaryNavLabel: string
    mobileNavLabel: string
  }
  hero: {
    eyebrow: string
    headline: string
    subheadline: string
    primaryCta: string
    secondaryCta: string
    deployQuickLabel: string
    deployCloudTab: string
    deployLocalTab: string
    deployCloudReadout: string
    deployLocalReadout: string
    specTiles: readonly {
      kicker: string
      value: string
    }[]
    studioStageLabel: string
    studioLiveBadge: string
    formatDocumentary: string
    formatPromo: string
    playLabel: string
    pauseLabel: string
    restartLabel: string
    timelineLabel: string
    attributionPrefix: string
  }
  deployment: {
    eyebrow: string
    heading: string
    description: string
    switchLabel: string
    cloudTab: string
    localTab: string
    cloudOption: {
      badge: string
      title: string
      subtitle: string
      statusBadge: string
      summary: string
      points: readonly {
        title: string
        detail: string
      }[]
      codeTitle: string
    }
    localOption: {
      badge: string
      title: string
      subtitle: string
      statusBadge: string
      summary: string
      points: readonly {
        title: string
        detail: string
      }[]
      codeTitle: string
    }
    copyButton: string
    copiedButton: string
  }
  techStack: {
    eyebrow: string
    heading: string
    description: string
    filterAll: string
    filterAriaLabel: string
  }
  solutions: {
    eyebrow: string
    heading: string
    description: string
    deliverableLabel: string
    scopeLabel: string
    items: readonly CommercialSolution[]
  }
  examples: {
    eyebrow: string
    heading: string
    description: string
    filterAll: string
    filterLong: string
    filterShorts: string
    filterSimulator: string
    longSectionTitle: string
    longSectionSubtitle: string
    longChaptersLabel: string
    longPlayOverlay: string
    longSourceSpecNote: string
    shortsSectionTitle: string
    shortsSectionSubtitle: string
    shortsCompositionBadge: string
    shortsScenesUnit: string
    simulatorSectionTitle: string
    simulatorSectionSubtitle: string
    playLabel: string
    pauseLabel: string
    muteLabel: string
    unmuteLabel: string
    audioTrackLabel: string
    soundOnLabel: string
    soundOffLabel: string
    waveformLabel: string
    interactiveCanvasBadge: string
    cases: Record<CommercialCaseId, CommercialCaseCopy>
  }
  apiExplorer: {
    eyebrow: string
    heading: string
    description: string
    presetListLabel: string
    requestLabel: string
    responseLabel: string
    streamLabel: string
    runButton: string
    runningButton: string
    rerunButton: string
    previewOutputButton: string
    idleHint: string
    completedBadge: string
    copyButton: string
    copiedButton: string
    presets: Record<ApiPresetId, ApiPresetCopy>
  }
  antiAi: {
    eyebrow: string
    heading: string
    description: string
    modeCompare: string
    modeGeneric: string
    modePlatform: string
    items: readonly ContrastItem[]
  }
  company: {
    eyebrow: string
    heading: string
    founderLabel: string
    founderName: string
    founderRole: string
    originLabel: string
    originValue: string
    educationLabel: string
    educationValue: string
    founderNoteLabel: string
    founderNote: string
    contactHeading: string
    emailLabel: string
    phoneLabel: string
    githubLabel: string
    socialChannelsLabel: string
    websitesLabel: string
    whatsappAction: string
    callAction: string
    copyAction: string
    copiedAction: string
    architectureLinkLabel: string
    researchLinkLabel: string
  }
  pipeline: {
    eyebrow: string
    heading: string
    description: string
    stageListLabel: string
    stackLabel: string
    runtimeLabel: string
    kafkaTopicLabel: string
    minioContractLabel: string
    rationaleLabel: string
    failurePolicyLabel: string
    payloadLabel: string
    copyButton: string
    copiedButton: string
    stages: Record<StageId, LocalizedStageCopy>
  }
  decisions: {
    eyebrow: string
    heading: string
    description: string
    problemLabel: string
    decisionLabel: string
    tradeoffLabel: string
    items: readonly ArchitecturalDecision[]
  }
  readiness: {
    eyebrow: string
    heading: string
    statusColumnTitle: string
    milestonesColumnTitle: string
    statusItems: readonly {
      label: string
      state: string
      detail: string
    }[]
    milestones: readonly {
      phase: string
      title: string
      detail: string
    }[]
    linksHeading: string
    contactLabel: string
    footerNote: string
    architectureFooterLink: string
  }
  architecturePage: {
    eyebrow: string
    title: string
    lead: string
    backToOverview: string
    flowLabel: string
    flowNote: string
    backboneValue: string
    topologyHeading: string
    topologyIntro: string
    kafkaTableHeaders: {
      topic: string
      producerConsumer: string
      dlq: string
      retry: string
      guarantee: string
    }
    kafkaTopics: readonly KafkaTopicSpec[]
    storageHeading: string
    storageIntro: string
    storageTableHeaders: {
      prefix: string
      stage: string
      format: string
      retention: string
      contents: string
    }
    minioBuckets: readonly MinioBucketSpec[]
    inventoryHeading: string
    inventoryIntro: string
    inventoryTableHeaders: {
      stage: string
      model: string
      runtime: string
      responsibility: string
      artifacts: string
    }
    modelInventory: readonly ModelInventoryRow[]
    observabilityHeading: string
    observabilityItems: readonly {
      title: string
      detail: string
    }[]
  }
  researchPage: {
    eyebrow: string
    title: string
    lead: string
    metadata: readonly {
      label: string
      value: string
    }[]
    tocLabel: string
    backToOverview: string
    comparisonHeading: string
    comparisonIntro: string
    comparisonHeaders: {
      model: string
      architecture: string
      bilingual: string
      latency: string
      eval: string
      role: string
    }
    comparisonRows: readonly VoiceModelComparison[]
    sections: readonly ResearchSection[]
  }
}
