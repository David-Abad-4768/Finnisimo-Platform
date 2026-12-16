import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Play } from 'lucide-react'
import { JsonCodeBlock } from '@/components/JsonCodeBlock'
import { SectionReveal } from '@/components/ScrollReveal'
import { useLanguage } from '@/context/LanguageProvider'
import {
  API_PRESETS,
  formatApiSnippet,
  type ApiPresetId,
  type CodeTab,
} from '@/data/apiPresets'
import { API_SIMULATOR_STEPS } from '@/data/studioDemos'
import { copyToClipboard } from '@/utils/clipboard'

const CODE_TABS: readonly { id: CodeTab; label: string }[] = [
  { id: 'curl', label: 'cURL' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'python', label: 'Python' },
]

const SNIPPET_TOKEN_REGEX =
  /("(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\])*'|\b(?:const|await|fetch|import|True|False|None|true|false|null|curl)\b|-?\d+(?:\.\d+)?)/g

function highlightCodeLine(line: string, lineIndex: number): ReactNode[] {
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  SNIPPET_TOKEN_REGEX.lastIndex = 0
  while ((match = SNIPPET_TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span
          key={`${lineIndex}-plain-${lastIndex}`}
          className="text-[#0F172A] dark:text-[#E2E8F0]"
        >
          {line.slice(lastIndex, match.index)}
        </span>,
      )
    }

    const token = match[0]
    let className = 'text-[#0F172A] dark:text-[#F8FAFC]'

    if (
      token.startsWith('"') ||
      token.startsWith("'") ||
      token.startsWith('`')
    ) {
      const nextChar = line[match.index + token.length]
      if (nextChar === ':') {
        className = 'text-[#19295A] font-medium dark:text-[#93C5FD]'
      } else {
        className = 'text-[#15803D] dark:text-[#86EFAC]'
      }
    } else if (/^-?\d/.test(token)) {
      className = 'text-[#B45309] dark:text-[#FDBA74]'
    } else {
      className = 'text-[#2E7BFF] font-medium dark:text-[#5B9BFF]'
    }

    parts.push(
      <span key={`${lineIndex}-tok-${match.index}`} className={className}>
        {token}
      </span>,
    )

    lastIndex = match.index + token.length
  }

  if (lastIndex < line.length) {
    parts.push(
      <span
        key={`${lineIndex}-tail-${lastIndex}`}
        className="text-[#0F172A] dark:text-[#E2E8F0]"
      >
        {line.slice(lastIndex)}
      </span>,
    )
  }

  return parts
}

interface VideoApiExplorerProps {
  onPreviewInStudio?: (format: '16:9' | '9:16') => void
}

export function VideoApiExplorer({ onPreviewInStudio }: VideoApiExplorerProps) {
  const { locale, t } = useLanguage()
  const [selectedPresetId, setSelectedPresetId] =
    useState<ApiPresetId>('promo-9x16')
  const [activeTab, setActiveTab] = useState<CodeTab>('curl')
  const [copiedRequest, setCopiedRequest] = useState(false)

  // Live simulation state
  const [simState, setSimState] = useState<'idle' | 'running' | 'completed'>(
    'idle',
  )
  const [visibleStepCount, setVisibleStepCount] = useState(0)
  const timersRef = useRef<number[]>([])

  const activePreset =
    API_PRESETS.find((preset) => preset.id === selectedPresetId) ??
    API_PRESETS[0]!
  const activeCopy = t.apiExplorer.presets[activePreset.id]

  const clearTimers = () => {
    for (const id of timersRef.current) {
      window.clearTimeout(id)
    }
    timersRef.current = []
  }

  useEffect(() => {
    return () => clearTimers()
  }, [])

  // Reset simulation cleanly when preset changes
  useEffect(() => {
    clearTimers()
    setSimState('idle')
    setVisibleStepCount(0)
  }, [selectedPresetId])

  const runSimulation = () => {
    clearTimers()
    setSimState('running')
    setVisibleStepCount(1)

    API_SIMULATOR_STEPS.forEach((step, idx) => {
      if (idx === 0) return
      const id = window.setTimeout(() => {
        setVisibleStepCount(idx + 1)
        if (idx === API_SIMULATOR_STEPS.length - 1) {
          setSimState('completed')
        }
      }, step.elapsedMs)
      timersRef.current.push(id)
    })
  }

  const requestSnippet = useMemo(
    () => formatApiSnippet(activePreset, activeTab),
    [activePreset, activeTab],
  )
  const requestLines = useMemo(
    () => requestSnippet.split('\n'),
    [requestSnippet],
  )

  const completedResponsePayload = useMemo<Record<string, unknown>>(() => {
    const jobId = String(activePreset.responseBody.job_id ?? 'vid_01JMRB4K9')
    return {
      ...activePreset.responseBody,
      status: simState === 'completed' ? 'completed' : 'queued',
      duration_sec:
        activePreset.id === 'promo-9x16'
          ? 15.0
          : activePreset.id === 'documentary-16x9'
            ? 180.0
            : 45.0,
      mp4_url: `https://cdn.softfinn.cloud/renders/${jobId}/${activePreset.id}.mp4`,
      webhook_delivered: simState === 'completed',
    }
  }, [activePreset, simState])

  const handleCopyRequest = async () => {
    const ok = await copyToClipboard(requestSnippet)
    if (ok) {
      setCopiedRequest(true)
      window.setTimeout(() => setCopiedRequest(false), 1800)
    }
  }

  const handlePreviewJump = () => {
    const targetFormat: '16:9' | '9:16' =
      activePreset.id === 'promo-9x16' ? '9:16' : '16:9'
    onPreviewInStudio?.(targetFormat)
    document
      .getElementById('hero-studio')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const progressPercent = Math.round(
    (visibleStepCount / API_SIMULATOR_STEPS.length) * 100,
  )

  return (
    <section
      id="video-api"
      className="scroll-mt-20 border-b border-[#E2E8F0] py-14 sm:py-24 dark:border-[#D6E2FF]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
            {t.apiExplorer.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.apiExplorer.heading}
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
            {t.apiExplorer.description}
          </p>
        </SectionReveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-12">
          {/* Left Side: Preset selector + Code Request + Run button */}
          <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-7">
            {/* Horizontal preset pills with layoutId */}
            <div
              role="tablist"
              aria-label={t.apiExplorer.presetListLabel}
              className="grid grid-cols-1 gap-2 sm:grid-cols-3"
            >
              {API_PRESETS.map((preset) => {
                const copy = t.apiExplorer.presets[preset.id]
                const isActive = preset.id === activePreset.id

                return (
                  <button
                    key={preset.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`relative rounded-xl border p-3.5 text-left transition-colors duration-150 ${
                      isActive
                        ? 'border-[#2E7BFF] bg-[#FFFFFF] dark:border-[#2E7BFF]/70 dark:bg-[#0C1326]'
                        : 'border-[#E2E8F0] bg-[#FFFFFF]/70 hover:border-[#94A3B8] dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]/50 dark:hover:border-[#D6E2FF]/25'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="api-preset-bar"
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-x-3 top-0 h-[2px] bg-[#2E7BFF]"
                      />
                    )}
                    <span className="block font-mono text-[10px] font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                      {preset.formatBadge}
                    </span>
                    <span className="mt-1 block font-display text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {copy.title}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Code Request Sandbox */}
            <div className="studio-card overflow-hidden rounded-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
                <span className="font-mono text-[11px] font-medium text-[#19295A] dark:text-[#D6E2FF]">
                  {t.apiExplorer.requestLabel}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  <div
                    role="tablist"
                    aria-label="Code language"
                    className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-0.5 font-mono text-[11px] dark:border-[#D6E2FF]/12 dark:bg-[#060A14]"
                  >
                    {CODE_TABS.map((tab) => {
                      const active = activeTab === tab.id
                      return (
                        <button
                          key={tab.id}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveTab(tab.id)}
                          className={`relative rounded-md px-2.5 py-0.5 transition-colors duration-150 ${
                            active
                              ? 'text-[#FFFFFF]'
                              : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="api-code-tab"
                              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                              className="absolute inset-0 rounded-md bg-[#2E7BFF]"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyRequest}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                  >
                    {copiedRequest ? (
                      <>
                        <Check
                          className="h-3 w-3 text-[#2E7BFF] dark:text-[#5B9BFF]"
                          aria-hidden="true"
                        />
                        <span>{t.apiExplorer.copiedButton}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>{t.apiExplorer.copyButton}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                data-lenis-prevent
                className="max-h-[340px] w-full max-w-full overflow-auto bg-[#F8FAFC] p-4 dark:bg-[#070C18]"
              >
                <pre className="font-mono text-xs leading-relaxed">
                  <code>
                    {requestLines.map((line, index) => (
                      <div key={index} className="table-row">
                        <span
                          aria-hidden="true"
                          className="table-cell select-none pr-4 text-right text-[11px] text-[#64748B] dark:text-[#64748B]"
                        >
                          {index + 1}
                        </span>
                        <span className="table-cell whitespace-pre">
                          {highlightCodeLine(line, index)}
                        </span>
                      </div>
                    ))}
                  </code>
                </pre>
              </div>

              {/* Action footer with Run Generation button */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 dark:border-[#D6E2FF]/10 dark:bg-[#0C1326]">
                <p className="max-w-md text-xs text-[#475569] dark:text-[#94A3B8]">
                  {activeCopy.summary}
                </p>

                <button
                  type="button"
                  onClick={runSimulation}
                  disabled={simState === 'running'}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2E7BFF] px-4 py-2 font-mono text-xs font-medium text-[#FFFFFF] transition-opacity duration-150 hover:opacity-90 disabled:opacity-65 sm:min-h-0 sm:w-auto"
                >
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {simState === 'running'
                      ? t.apiExplorer.runningButton
                      : simState === 'completed'
                        ? t.apiExplorer.rerunButton
                        : t.apiExplorer.runButton}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Live Execution Stream & Webhook Payload */}
          <div className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5">
            <div className="studio-card flex flex-col overflow-hidden rounded-xl">
              <div className="flex items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#19295A] dark:text-[#D6E2FF]">
                  {t.apiExplorer.streamLabel}
                </span>
                {simState === 'completed' && (
                  <span className="rounded bg-[#2E7BFF]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#2E7BFF] dark:text-[#5B9BFF]">
                    {t.apiExplorer.completedBadge}
                  </span>
                )}
              </div>

              {/* Progress hairline */}
              <div className="h-[3px] w-full bg-[#E2E8F0] dark:bg-[#111C38]">
                <motion.div
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full bg-[#2E7BFF]"
                />
              </div>

              <div className="min-h-[224px] p-4">
                {simState === 'idle' ? (
                  <div className="flex h-full min-h-[192px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-5 text-center dark:border-[#D6E2FF]/15 dark:bg-[#070C18]">
                    <p className="max-w-xs text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {t.apiExplorer.idleHint}
                    </p>
                    <button
                      type="button"
                      onClick={runSimulation}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#2E7BFF]/40 bg-[#2E7BFF]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#2E7BFF] transition-colors duration-150 hover:bg-[#2E7BFF] hover:text-[#FFFFFF] dark:text-[#5B9BFF]"
                    >
                      <Play className="h-3 w-3" aria-hidden="true" />
                      <span>{t.apiExplorer.runButton}</span>
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-2.5">
                    <AnimatePresence initial={false}>
                      {API_SIMULATOR_STEPS.slice(0, visibleStepCount).map(
                        (step, idx) => {
                          const isLatestRunning =
                            simState === 'running' &&
                            idx === visibleStepCount - 1
                          return (
                            <motion.li
                              key={step.status}
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="flex items-start justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 dark:border-[#D6E2FF]/10 dark:bg-[#070C18]"
                            >
                              <div className="flex items-start gap-2.5">
                                <span
                                  className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
                                    isLatestRunning
                                      ? 'animate-pulse bg-[#2E7BFF]'
                                      : 'bg-[#2E7BFF]'
                                  }`}
                                />
                                <div>
                                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                                    <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                      {step.status}
                                    </span>
                                    <span className="rounded bg-[#2E7BFF]/12 px-1.5 py-0.5 text-[10px] text-[#2E7BFF] dark:text-[#5B9BFF]">
                                      {step.engine}
                                    </span>
                                  </div>
                                  <p className="mt-0.5 text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                    {step.label[locale]}
                                  </p>
                                </div>
                              </div>
                              <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                                +{(step.elapsedMs / 1000).toFixed(2)}s
                              </span>
                            </motion.li>
                          )
                        },
                      )}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {simState === 'completed' && (
                <div className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
                  <button
                    type="button"
                    onClick={handlePreviewJump}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#2E7BFF] bg-[#2E7BFF]/10 px-3 py-2 font-mono text-xs font-medium text-[#2E7BFF] transition-colors duration-150 hover:bg-[#2E7BFF] hover:text-[#FFFFFF] dark:text-[#5B9BFF]"
                  >
                    <span>{t.apiExplorer.previewOutputButton}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>

            {/* Structured JSON response */}
            <JsonCodeBlock
              data={completedResponsePayload}
              label={t.apiExplorer.responseLabel}
              copyLabel={t.apiExplorer.copyButton}
              copiedLabel={t.apiExplorer.copiedButton}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
