import { Link } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { SoftFinnWordmark } from '@/components/SoftFinnWordmark'
import { useLanguage } from '@/context/LanguageProvider'
import { CONTACT_INFO, SOCIAL_CHANNELS } from '@/data/studioDemos'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] dark:border-[#D6E2FF]/10 dark:bg-[#060A14]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-lg space-y-3">
            <SoftFinnWordmark size="sm" />
            <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {t.readiness.footerNote}
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            {/* Official Social Icon Links */}
            <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-between gap-2 rounded-lg border border-slate-200 bg-[#FFFFFF] px-3.5 py-2 font-mono text-xs text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] sm:min-h-0 sm:justify-start sm:px-3 sm:py-1.5 dark:border-[#D6E2FF]/15 dark:bg-[#0C1326] dark:text-[#F8FAFC] dark:hover:border-[#60A5FA]"
                >
                  <span className="inline-flex items-center gap-2">
                    <img
                      src={channel.iconSrc}
                      alt={channel.name}
                      className={`h-4 w-4 shrink-0 object-contain ${
                        channel.invertInDark ? 'dark:invert' : ''
                      }`}
                    />
                    <span>{channel.name}</span>
                  </span>
                  <ArrowUpRight
                    className="h-3 w-3 text-[#64748B] dark:text-[#94A3B8]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            {/* Routes & Websites */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
              <Link
                to="/architecture"
                className="text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              >
                {t.readiness.architectureFooterLink}
              </Link>
              <a
                href={CONTACT_INFO.webPrimary}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0F172A] transition-colors duration-150 hover:text-[#2E7BFF] dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
              >
                <span>softfinn.net</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.webCloud}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#0F172A] transition-colors duration-150 hover:text-[#2E7BFF] dark:text-[#F8FAFC] dark:hover:text-[#60A5FA]"
              >
                <span>softfinn.cloud</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            {/* Direct Email, Phone & WhatsApp */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-xs">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-[#2E7BFF] underline-offset-4 hover:underline dark:text-[#60A5FA]"
              >
                {CONTACT_INFO.email}
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                className="text-[#475569] transition-colors duration-150 hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              >
                {CONTACT_INFO.phoneDisplay}
              </a>
              <a
                href={CONTACT_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#475569] transition-colors duration-150 hover:text-[#2E7BFF] dark:text-[#94A3B8] dark:hover:text-[#60A5FA]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
