import type { HTMLAttributes, ReactNode } from 'react'

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hudBrackets?: boolean
}

export function SpotlightCard({
  children,
  className = '',
  hudBrackets = false,
  ...rest
}: SpotlightCardProps) {
  return (
    <div
      className={`studio-card overflow-hidden ${className}`}
      {...rest}
    >
      {hudBrackets && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-10 h-2.5 w-2.5 border-t border-l border-[#2E7BFF]/35 dark:border-[#60A5FA]/35"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 z-10 h-2.5 w-2.5 border-r border-b border-[#2E7BFF]/35 dark:border-[#60A5FA]/35"
          />
        </>
      )}
      {children}
    </div>
  )
}
