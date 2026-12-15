interface SoftFinnWordmarkProps {
  size?: 'sm' | 'md'
}

export function SoftFinnWordmark({ size = 'md' }: SoftFinnWordmarkProps) {
  const darkImgClass = size === 'sm' ? 'h-5 w-auto' : 'h-7 w-auto'
  const lightIconClass = size === 'sm' ? 'h-5 w-auto' : 'h-6 w-auto'
  const textClass =
    size === 'sm'
      ? 'text-base leading-none tracking-[0.04em]'
      : 'text-xl leading-none tracking-[0.04em]'

  return (
    <span className="inline-flex items-center">
      {/* Dark Mode: full transparent horizontal wordmark */}
      <img
        src="/branding/SF_Rev1_Transparent-01.png"
        alt="SoftFinn"
        className={`hidden dark:block ${darkImgClass}`}
      />

      {/* Light Mode: SF monogram + crisp high-contrast HTML wordmark */}
      <span className="inline-flex items-center gap-2 dark:hidden">
        <img
          src="/branding/SF_Rev1_Transparent-02.png"
          alt=""
          aria-hidden="true"
          className={lightIconClass}
        />
        <span className={`font-sans font-bold italic ${textClass}`}>
          <span className="text-[#19295A]">SOFT</span>
          <span className="text-[#2E7BFF]">FINN</span>
        </span>
      </span>
    </span>
  )
}
