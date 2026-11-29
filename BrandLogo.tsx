import { cn } from '../../lib/cn'

interface BrandLogoProps {
  className?: string
  showSubtitle?: boolean
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Custom CampusMate AI brand emblem and wordmark.
 */
export function BrandLogo({
  className,
  showSubtitle = false,
  size = 'md',
}: BrandLogoProps) {
  const iconSizes = {
    sm: 'h-8 w-8 rounded-xl',
    md: 'h-10 w-10 rounded-2xl',
    lg: 'h-12 w-12 rounded-2xl',
  }

  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-lg shadow-blue-600/25 ring-1 ring-white/50',
          iconSizes[size],
        )}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6 text-white"
        >
          <circle
            cx="18"
            cy="18"
            r="7.5"
            stroke="currentColor"
            strokeWidth="2.1"
            opacity="0.95"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="14"
            ry="5.5"
            transform="rotate(-28 18 18)"
            stroke="currentColor"
            strokeWidth="1.9"
            opacity="0.82"
          />
          <circle cx="18" cy="18" r="2.8" fill="currentColor" />
          <circle cx="28.5" cy="12" r="1.8" fill="#E0E7FF" />
        </svg>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-tr from-white/25 via-transparent to-transparent"
        />
      </div>

      <div className="flex flex-col text-left">
        <span className="font-display text-lg font-bold tracking-tight text-slate-900 leading-none">
          CampusMate{' '}
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI
          </span>
        </span>
        {showSubtitle && (
          <span className="mt-1 text-[11px] font-medium tracking-wide text-slate-500 uppercase">
            Smart Campus OS
          </span>
        )}
      </div>
    </div>
  )
}
