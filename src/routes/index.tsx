import { useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Cloud, Play, ShieldCheck } from 'lucide-react'
import { AntiAiContrastSection } from '@/components/AntiAiContrastSection'
import { CommercialSolutionsSection } from '@/components/CommercialSolutionsSection'
import { CompanyFounderSection } from '@/components/CompanyFounderSection'
import {
  DeploymentSovereigntySection,
  type DeploymentMode,
} from '@/components/DeploymentSovereigntySection'
import { HeroStudioPlayer } from '@/components/HeroStudioPlayer'
import { ProductionExamplesSection } from '@/components/ProductionExamplesSection'
import {
  EDITORIAL_EASE,
  StaggerGrid,
  StaggerItem,
} from '@/components/ScrollReveal'
import { SoftFinnWordmark } from '@/components/SoftFinnWordmark'
import { SpotlightCard } from '@/components/SpotlightCard'
import { TacticalHaloBackdrop } from '@/components/TacticalHaloBackdrop'
import { TechStackSection } from '@/components/TechStackSection'
import { VideoApiExplorer } from '@/components/VideoApiExplorer'
import { useLanguage } from '@/context/LanguageProvider'

function OverviewPage() {
  const { t } = useLanguage()
  const [heroFormat, setHeroFormat] = useState<'16:9' | '9:16'>('16:9')
  const [deployMode, setDeployMode] = useState<DeploymentMode>('local')
  const heroSectionRef = useRef<HTMLElement | null>(null)

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  })

  // Ultra-subtle GPU-composited depth as Hero leaves viewport
  const backdropY = useTransform(heroProgress, [0, 1], [0, 56])
  const backdropOpacity = useTransform(heroProgress, [0, 1], [1, 0.35])
  const monitorScale = useTransform(heroProgress, [0, 1], [1, 0.985])
  const monitorOpacity = useTransform(heroProgress, [0, 1], [1, 0.85])

  return (
    <div>
      {/* Calm Widescreen Studio Hero with Subtle GPU Scroll-Linked Depth */}
      <section
        ref={heroSectionRef}
        className="relative overflow-hidden border-b border-[#E2E8F0] py-8 sm:py-16 lg:py-20 dark:border-[#D6E2FF]/10"
      >
        <TacticalHaloBackdrop
          scrollY={backdropY}
          scrollOpacity={backdropOpacity}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Asymmetric 12-Column Widescreen Command Stage */}
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
            {/* Left 6 Columns: Narrative + CTAs + Deployment Quick-Selector */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-6"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <SoftFinnWordmark size="sm" />
                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-[#CBD5E1] sm:inline-block dark:bg-[#D6E2FF]/20"
                />
                <span className="font-mono text-[10px] font-medium tracking-wider text-[#2E7BFF] sm:text-[11px] dark:text-[#60A5FA]">
                  {t.hero.eyebrow}
                </span>
              </div>

              <h1 className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.035em] text-[#0F172A] sm:text-5xl lg:text-6xl xl:text-[3.3rem] dark:text-[#F8FAFC]">
                {t.hero.headline}
              </h1>

              <p className="text-sm leading-relaxed text-[#475569] sm:text-lg dark:text-[#94A3B8]">
                {t.hero.subheadline}
              </p>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#video-api"
                  className="btn-tactical-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold"
                >
                  <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.hero.primaryCta}</span>
                </a>

                <a
                  href="#deployment"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#19295A] transition-colors duration-150 hover:border-[#2E7BFF] hover:text-[#2E7BFF] dark:border-[#D6E2FF]/15 dark:bg-[#0C1326] dark:text-[#D6E2FF] dark:hover:border-[#60A5FA] dark:hover:text-[#FFFFFF]"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Interactive Deployment Mode Quick-Selector */}
              <div className="studio-card min-w-0 rounded-xl p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                    {t.hero.deployQuickLabel}
                  </span>

                  <div
                    role="group"
                    aria-label={t.hero.deployQuickLabel}
                    className="inline-flex max-w-full flex-wrap rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] p-0.5 font-mono text-[11px] dark:border-[#D6E2FF]/15 dark:bg-[#060A14]"
                  >
                    {(
                      [
                        { id: 'cloud', label: t.hero.deployCloudTab, Icon: Cloud },
                        {
                          id: 'local',
                          label: t.hero.deployLocalTab,
                          Icon: ShieldCheck,
                        },
                      ] as const
                    ).map(({ id, label, Icon }) => {
                      const active = deployMode === id
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setDeployMode(id)}
                          aria-pressed={active}
                          className={`relative inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 transition-colors duration-150 ${
                            active
                              ? 'text-[#FFFFFF]'
                              : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="hero-deploy-pill"
                              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                              className="absolute inset-0 rounded-md bg-[#2E7BFF]"
                            />
                          )}
                          <Icon className="relative z-10 h-3 w-3 shrink-0" aria-hidden="true" />
                          <span className="relative z-10">{label}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div
                  data-lenis-prevent
                  className="mt-2.5 w-full max-w-full overflow-x-auto rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 dark:border-[#D6E2FF]/10 dark:bg-[#060A14]"
                >
                  <code className="block whitespace-nowrap font-mono text-[11px] text-[#19295A] dark:text-[#60A5FA]">
                    {deployMode === 'cloud'
                      ? t.hero.deployCloudReadout
                      : t.hero.deployLocalReadout}
                  </code>
                </div>
              </div>
            </motion.div>

            {/* Right 6 Columns: Live Studio HUD Monitor with subtle scroll depth */}
            <motion.div
              id="hero-studio"
              style={{ scale: monitorScale, opacity: monitorOpacity }}
              className="min-w-0 scroll-mt-24 will-change-transform lg:col-span-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              >
                <HeroStudioPlayer
                  externalFormat={heroFormat}
                  onFormatChange={setHeroFormat}
                />
              </motion.div>
            </motion.div>
          </div>

          {/* 4-Tile Engineering Spec Strip with smooth stagger */}
          <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {t.hero.specTiles.map((tile, idx) => (
              <StaggerItem key={tile.kicker}>
                <SpotlightCard className="h-full rounded-xl p-4 sm:p-5">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
                    0{idx + 1} · {tile.kicker}
                  </span>
                  <p className="mt-1.5 font-display text-sm font-semibold leading-snug text-[#0F172A] dark:text-[#F8FAFC]">
                    {tile.value}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CommercialSolutionsSection />
      <DeploymentSovereigntySection
        externalMode={deployMode}
        onModeChange={setDeployMode}
      />
      <ProductionExamplesSection />
      <TechStackSection />
      <VideoApiExplorer onPreviewInStudio={(fmt) => setHeroFormat(fmt)} />
      <AntiAiContrastSection />
      <CompanyFounderSection />
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: OverviewPage,
})
