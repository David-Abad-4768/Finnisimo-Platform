import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Cloud, Copy, ShieldCheck, Terminal } from 'lucide-react'
import {
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/ScrollReveal'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'
import { copyToClipboard } from '@/utils/clipboard'

export type DeploymentMode = 'cloud' | 'local'

const CLOUD_QUICKSTART_SNIPPET = `# SoftFinn Managed Cloud API — Zero-Ops REST + Webhooks
curl -X POST https://api.softfinn.cloud/v1/videos/generate \\
  -H "Authorization: Bearer $SOFTFINN_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "use_case": "promotional_campaign",
    "formats": ["16:9", "9:16"],
    "languages": ["en", "es"],
    "model_routing": {
      "research": "gemini-neon",
      "editorial": "claude",
      "verification": "gemini-carbon"
    },
    "voice_profile": "softfinn-studio-bilingual",
    "webhook_url": "https://your-app.example.com/webhooks/finnisimo"
  }'`

const LOCAL_ONPREM_SNIPPET = `# SoftFinn Sovereign On-Premise — Private VPC / Local NVIDIA CUDA
# .env.sovereign (never leaves client infrastructure)
DATA_BOUNDARY=PRIVATE_VPC
KAFKA_BROKER=kafka.internal.local:9092
MINIO_ENDPOINT=http://minio.internal.local:9000
LOCAL_TTS_ENGINES=F5-TTS,StyleTTS2,IndexTTS-2.5-Pro
WHISPERX_DEVICE=cuda:0
REMOTION_CONCURRENCY=4
LLM_ROUTING_MODE=HYBRID_PRIVATE_VPC  # or AIR_GAPPED_LOCAL

# Launch private Kafka + MinIO + CUDA Voice/Align + Remotion workers
docker compose -f compose.sovereign.yml --profile cuda-local up -d

# Verify isolated node telemetry
docker compose -f compose.sovereign.yml ps --format table`

interface DeploymentSovereigntySectionProps {
  externalMode?: DeploymentMode
  onModeChange?: (mode: DeploymentMode) => void
}

export function DeploymentSovereigntySection({
  externalMode,
  onModeChange,
}: DeploymentSovereigntySectionProps) {
  const { t } = useLanguage()
  const [internalMode, setInternalMode] = useState<DeploymentMode>('local')
  const [copied, setCopied] = useState(false)

  const mode = externalMode ?? internalMode
  const setMode = (next: DeploymentMode) => {
    setInternalMode(next)
    onModeChange?.(next)
  }

  const dep = t.deployment
  const activeOption = mode === 'cloud' ? dep.cloudOption : dep.localOption
  const activeSnippet =
    mode === 'cloud' ? CLOUD_QUICKSTART_SNIPPET : LOCAL_ONPREM_SNIPPET

  const handleCopy = async () => {
    const ok = await copyToClipboard(activeSnippet)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <section
      id="deployment"
      className="scroll-mt-20 border-b border-[#E2E8F0]/80 py-14 sm:py-24 dark:border-[#D6E2FF]/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col justify-between gap-5 sm:gap-6 lg:flex-row lg:items-end">
          <SectionReveal className="max-w-3xl space-y-3">
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
              {dep.eyebrow}
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
              {dep.heading}
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A3B8]">
              {dep.description}
            </p>
          </SectionReveal>

          <div
            role="tablist"
            aria-label={dep.switchLabel}
            className="flex w-full flex-col rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-1 font-mono text-xs sm:inline-flex sm:w-auto sm:flex-row dark:border-[#D6E2FF]/15 dark:bg-[#0C1326]"
          >
            {(
              [
                { id: 'cloud', label: dep.cloudTab, Icon: Cloud },
                { id: 'local', label: dep.localTab, Icon: ShieldCheck },
              ] as const
            ).map(({ id, label, Icon }) => {
              const active = mode === id
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setMode(id)}
                  className={`relative inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-3.5 py-2 transition-colors duration-150 sm:min-h-0 ${
                    active
                      ? 'text-[#FFFFFF]'
                      : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="deploy-mode-pill"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 rounded-lg bg-[#2E7BFF]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
                  <span className="relative z-10">{label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Side-by-Side Comparison Cards */}
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          {/* Option A: SoftFinn Managed Cloud API */}
          <StaggerItem className="min-w-0">
            <SpotlightCard
              onClick={() => setMode('cloud')}
              className={`flex h-full cursor-pointer flex-col justify-between rounded-xl p-4 sm:p-6 lg:p-7 ${
                mode === 'cloud'
                  ? 'ring-1 ring-[#2E7BFF]/65 dark:ring-[#60A5FA]/60'
                  : ''
              }`}
            >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2E7BFF] dark:text-[#60A5FA]">
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dep.cloudOption.badge}</span>
                </span>
                <span className="rounded border border-[#CBD5E1] bg-[#F8FAFC] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#19295A] dark:border-[#D6E2FF]/15 dark:bg-[#111C38] dark:text-[#D6E2FF]">
                  {dep.cloudOption.statusBadge}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {dep.cloudOption.title}
                </h3>
                <p className="text-sm font-medium text-[#19295A] dark:text-[#D6E2FF]">
                  {dep.cloudOption.subtitle}
                </p>
                <p className="pt-1 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {dep.cloudOption.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2 dark:border-[#D6E2FF]/10">
                {dep.cloudOption.points.map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-lg border border-[#E2E8F0]/90 bg-[#F8FAFC]/80 p-3.5 dark:border-[#D6E2FF]/10 dark:bg-[#070C18]/75"
                  >
                    <p className="font-display text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {pt.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Option B: Local / On-Premise Sovereign Edition */}
          <StaggerItem className="min-w-0">
            <SpotlightCard
              onClick={() => setMode('local')}
              className={`flex h-full cursor-pointer flex-col justify-between rounded-xl p-4 sm:p-6 lg:p-7 ${
                mode === 'local'
                  ? 'ring-1 ring-[#2E7BFF]/65 dark:ring-[#60A5FA]/60'
                  : ''
              }`}
            >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2E7BFF] dark:text-[#60A5FA]">
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dep.localOption.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded border border-[#2E7BFF]/40 bg-[#2E7BFF]/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2E7BFF] dark:text-[#60A5FA]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#2E7BFF] dark:bg-[#60A5FA]"
                  />
                  <span>{dep.localOption.statusBadge}</span>
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                  {dep.localOption.title}
                </h3>
                <p className="text-sm font-medium text-[#19295A] dark:text-[#D6E2FF]">
                  {dep.localOption.subtitle}
                </p>
                <p className="pt-1 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {dep.localOption.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3.5 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2 dark:border-[#D6E2FF]/10">
                {dep.localOption.points.map((pt) => (
                  <div
                    key={pt.title}
                    className="rounded-lg border border-[#E2E8F0]/90 bg-[#F8FAFC]/80 p-3.5 dark:border-[#D6E2FF]/10 dark:bg-[#070C18]/75"
                  >
                    <p className="font-display text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {pt.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {pt.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            </SpotlightCard>
          </StaggerItem>
        </StaggerGrid>

        {/* Interactive Deployment Command Preview Terminal */}
        <div className="studio-card mt-6 overflow-hidden rounded-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC]/90 px-4 py-3 dark:border-[#D6E2FF]/10 dark:bg-[#080E1E]/90">
            <div className="flex flex-wrap items-center gap-3">
              <Terminal
                className="h-4 w-4 text-[#2E7BFF] dark:text-[#60A5FA]"
                aria-hidden="true"
              />
              <span className="font-mono text-xs font-medium text-[#19295A] dark:text-[#D6E2FF]">
                {activeOption.codeTitle}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-[#2E7BFF]/35 bg-[#2E7BFF]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#2E7BFF] dark:text-[#60A5FA]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2E7BFF] dark:bg-[#60A5FA]"
                />
                <span>{activeOption.statusBadge}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-1 font-mono text-[11px] font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/15 dark:bg-[#111C38] dark:text-[#D6E2FF]"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#2E7BFF] dark:text-[#60A5FA]"
                    aria-hidden="true"
                  />
                  <span>{dep.copiedButton}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dep.copyButton}</span>
                </>
              )}
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              data-lenis-prevent
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-full overflow-x-auto bg-[#F8FAFC]/80 p-4 sm:p-5 dark:bg-[#060A14]/90"
            >
              <pre className="font-mono text-xs leading-relaxed text-[#0F172A] dark:text-[#D6E2FF]">
                <code>
                  {activeSnippet.split('\n').map((line, i) => {
                    const isComment = line.trimStart().startsWith('#')
                    const isCommand =
                      line.trimStart().startsWith('curl') ||
                      line.trimStart().startsWith('docker')
                    return (
                      <div key={i} className="table-row">
                        <span
                          aria-hidden="true"
                          className="table-cell select-none pr-4 text-right text-[11px] text-[#64748B]"
                        >
                          {i + 1}
                        </span>
                        <span
                          className={`table-cell whitespace-pre ${
                            isComment
                              ? 'text-[#64748B] dark:text-[#64748B]'
                              : isCommand
                                ? 'font-semibold text-[#2E7BFF] dark:text-[#60A5FA]'
                                : 'text-[#0F172A] dark:text-[#E2E8F0]'
                          }`}
                        >
                          {line}
                        </span>
                      </div>
                    )
                  })}
                </code>
              </pre>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
