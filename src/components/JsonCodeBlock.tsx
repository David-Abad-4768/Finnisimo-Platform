import { useMemo, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'
import { copyToClipboard } from '@/utils/clipboard'

interface JsonCodeBlockProps {
  data: Record<string, unknown>
  label: string
  copyLabel: string
  copiedLabel: string
}

const TOKEN_REGEX =
  /("(?:\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?:\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g

function highlightJsonLine(line: string, lineIndex: number): ReactNode[] {
  const parts: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  TOKEN_REGEX.lastIndex = 0
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span
          key={`${lineIndex}-plain-${lastIndex}`}
          className="text-[#475569] dark:text-[#94A3B8]"
        >
          {line.slice(lastIndex, match.index)}
        </span>,
      )
    }

    const token = match[0]
    let className = 'text-[#0F172A] dark:text-[#F8FAFC]'

    if (token.startsWith('"')) {
      if (token.endsWith(':')) {
        className = 'text-[#19295A] font-medium dark:text-[#93C5FD]'
      } else {
        className = 'text-[#15803D] dark:text-[#86EFAC]'
      }
    } else if (/^(true|false|null)$/.test(token)) {
      className = 'text-[#2E7BFF] font-medium dark:text-[#5B9BFF]'
    } else {
      className = 'text-[#B45309] dark:text-[#FDBA74]'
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
        className="text-[#475569] dark:text-[#94A3B8]"
      >
        {line.slice(lastIndex)}
      </span>,
    )
  }

  return parts
}

export function JsonCodeBlock({
  data,
  label,
  copyLabel,
  copiedLabel,
}: JsonCodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const formatted = useMemo(() => JSON.stringify(data, null, 2), [data])
  const lines = useMemo(() => formatted.split('\n'), [formatted])

  const handleCopy = async () => {
    const ok = await copyToClipboard(formatted)
    if (ok) {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <div className="studio-card w-full max-w-full overflow-hidden rounded-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#D6E2FF]/10 dark:bg-[#0B1224]">
        <span className="min-w-0 break-all font-mono text-[11px] uppercase tracking-wider text-[#19295A] dark:text-[#D6E2FF]">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1 font-mono text-[11px] text-[#0F172A] transition-colors duration-150 hover:border-[#2E7BFF] dark:border-[#D6E2FF]/12 dark:bg-[#111C38] dark:text-[#D6E2FF]"
        >
          {copied ? (
            <>
              <Check
                className="h-3 w-3 text-[#2E7BFF] dark:text-[#5B9BFF]"
                aria-hidden="true"
              />
              <span>{copiedLabel}</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>{copyLabel}</span>
            </>
          )}
        </button>
      </div>

      <div
        data-lenis-prevent
        className="w-full max-w-full overflow-x-auto bg-[#F8FAFC] p-4 dark:bg-[#070C18]"
      >
        <pre className="font-mono text-xs leading-relaxed">
          <code>
            {lines.map((line, index) => (
              <div key={index} className="table-row">
                <span
                  aria-hidden="true"
                  className="table-cell select-none pr-4 text-right text-[11px] text-[#64748B] dark:text-[#64748B]"
                >
                  {index + 1}
                </span>
                <span className="table-cell whitespace-pre">
                  {highlightJsonLine(line, index)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
