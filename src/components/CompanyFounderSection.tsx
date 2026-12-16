import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageSquare,
  Phone,
} from 'lucide-react'
import {
  SectionReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/ScrollReveal'
import { SoftFinnWordmark } from '@/components/SoftFinnWordmark'
import { SpotlightCard } from '@/components/SpotlightCard'
import { useLanguage } from '@/context/LanguageProvider'
import { CONTACT_INFO, SOCIAL_CHANNELS } from '@/data/studioDemos'
import { copyToClipboard } from '@/utils/clipboard'

export function CompanyFounderSection() {
  const { t } = useLanguage()
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null)

  const copyText = async (key: 'email' | 'phone', value: string) => {
    const ok = await copyToClipboard(value)
    if (ok) {
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1800)
    }
  }

  return (
    <section id="founder" className="scroll-mt-20 py-14 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionReveal className="max-w-3xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
            {t.company.eyebrow}
          </p>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F8FAFC]">
            {t.company.heading}
          </h2>
        </SectionReveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-12">
          {/* Founder Portrait + Bio + Brand Logos */}
          <StaggerItem className="min-w-0 lg:col-span-7">
            <SpotlightCard className="flex h-full flex-col justify-between gap-6 rounded-xl p-4 sm:gap-7 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
              {/* Smart Cropped Editorial Portrait */}
              <div className="relative aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#E2E8F0] shadow-inner sm:w-48 dark:border-[#D6E2FF]/15 dark:bg-[#0B1224]">
                <img
                  src="/branding/founder.jpeg"
                  alt={t.company.founderName}
                  className="h-full w-full object-cover object-[50%_18%]"
                />
                {/* Subtle dark-mode editorial bottom vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden bg-gradient-to-t from-[#060A14]/65 via-transparent to-transparent dark:block"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/5 dark:ring-[#D6E2FF]/10"
                />
              </div>

              <div className="flex-1 space-y-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#2E7BFF] dark:text-[#5B9BFF]">
                    {t.company.founderLabel}
                  </p>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-[1.75rem] dark:text-[#F8FAFC]">
                    {t.company.founderName}
                  </h3>
                  <p className="text-sm font-medium text-[#19295A] dark:text-[#D6E2FF]">
                    {t.company.founderRole}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                  {t.company.founderNote}
                </p>

                <dl className="grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2 dark:border-[#D6E2FF]/10">
                  <div className="space-y-0.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {t.company.originLabel}
                    </dt>
                    <dd className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.company.originValue}
                    </dd>
                  </div>
                  <div className="space-y-0.5">
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {t.company.educationLabel}
                    </dt>
                    <dd className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.company.educationValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* SoftFinn + Jala University logos side-by-side */}
            <div className="flex flex-wrap items-center gap-6 border-t border-[#E2E8F0] pt-6 dark:border-[#D6E2FF]/10">
              <SoftFinnWordmark size="md" />

              <span
                aria-hidden="true"
                className="h-6 w-px bg-[#E2E8F0] dark:bg-[#D6E2FF]/15"
              />

              <div className="inline-flex items-center dark:rounded-md dark:bg-[#F8FAFC] dark:px-3 dark:py-1.5">
                <img
                  src="/branding/jala.png"
                  alt="Jala University"
                  className="h-7 w-auto"
                />
              </div>
            </div>
            </SpotlightCard>
          </StaggerItem>

          {/* Direct Contact Channels & Technical Deep-Dives */}
          <StaggerItem className="min-w-0 lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between gap-6 rounded-xl p-4 sm:p-6 lg:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#2E7BFF] dark:text-[#60A5FA]">
                  {t.company.contactHeading}
                </p>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#19295A]/20 bg-[#19295A] p-1.5 dark:border-[#D6E2FF]/15">
                  <img
                    src="/branding/SF_Rev1_Transparent-02.png"
                    alt="SoftFinn Emblem"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>

              {/* Official Email Row */}
              <div className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#D6E2FF]/10 dark:bg-[#080E1E]">
                <div className="flex min-w-0 items-center gap-3">
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#2E7BFF] dark:text-[#5B9BFF]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {t.company.emailLabel}
                    </p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="block break-all font-mono text-xs font-medium text-[#0F172A] hover:text-[#2E7BFF] sm:truncate dark:text-[#F8FAFC] dark:hover:text-[#5B9BFF]"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => copyText('email', CONTACT_INFO.email)}
                  className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:min-h-0 sm:w-auto sm:px-2.5 sm:py-1 sm:text-[11px] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#2E7BFF] sm:h-3 sm:w-3"
                        aria-hidden="true"
                      />
                      <span>{t.company.copiedAction}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                      <span>{t.company.copyAction}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Direct Phone / WhatsApp Row */}
              <div className="flex flex-col gap-3 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#D6E2FF]/10 dark:bg-[#080E1E]">
                <div className="flex min-w-0 items-center gap-3">
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#2E7BFF] dark:text-[#5B9BFF]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                      {t.company.phoneLabel}
                    </p>
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="font-mono text-xs font-medium text-[#0F172A] hover:text-[#2E7BFF] dark:text-[#F8FAFC] dark:hover:text-[#5B9BFF]"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center sm:gap-1.5">
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#2E7BFF] px-3 py-1.5 font-mono text-xs font-medium text-[#FFFFFF] transition-opacity duration-150 hover:opacity-90 sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-[11px]"
                  >
                    <MessageSquare className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                    <span>{t.company.whatsappAction}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText('phone', CONTACT_INFO.phoneDisplay)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:min-h-0 sm:px-2.5 sm:py-1 sm:text-[11px] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#2E7BFF] sm:h-3 sm:w-3"
                          aria-hidden="true"
                        />
                        <span>{t.company.copiedAction}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 sm:h-3 sm:w-3" aria-hidden="true" />
                        <span>{t.company.copyAction}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Official Social Channels: GitHub, YouTube, Facebook */}
              <div className="space-y-2 pt-1">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t.company.socialChannelsLabel}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-2">
                  {SOCIAL_CHANNELS.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#FFFFFF] px-3 py-2.5 transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/15 dark:bg-[#080E1E] dark:hover:border-[#60A5FA]"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img
                          src={channel.iconSrc}
                          alt={channel.name}
                          className={`h-4 w-4 shrink-0 object-contain ${
                            channel.invertInDark ? 'dark:invert' : ''
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="font-display text-xs font-semibold leading-tight text-[#0F172A] dark:text-[#F8FAFC]">
                            {channel.name}
                          </p>
                          <p className="truncate font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                            {channel.handle}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-[#64748B] transition-colors duration-150 group-hover:text-[#2E7BFF] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>

              {/* Official Websites */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-0.5 font-mono text-xs">
                <span className="text-[10px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  {t.company.websitesLabel}:
                </span>
                <a
                  href={CONTACT_INFO.webPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2E7BFF] dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
                >
                  <span>softfinn.net</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.webCloud}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0F172A] transition-colors duration-150 hover:text-[#2E7BFF] dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
                >
                  <span>softfinn.cloud</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Technical Reviewer Deep-Dive Links */}
            <div className="flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-5 dark:border-[#D6E2FF]/10">
              <Link
                to="/architecture"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#2E7BFF] transition-opacity duration-150 hover:opacity-80 dark:text-[#5B9BFF]"
              >
                <span>{t.company.architectureLinkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/research"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              >
                <span>{t.company.researchLinkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            </SpotlightCard>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  )
}
