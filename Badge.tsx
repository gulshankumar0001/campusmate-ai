import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type BadgeVariant =
  | 'gradient'
  | 'blue'
  | 'purple'
  | 'emerald'
  | 'amber'
  | 'glass'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  pulse?: boolean
  icon?: ReactNode
  className?: string
}

const variantClasses: Record<BadgeVariant, string> = {
  gradient:
    'bg-gradient-to-r from-blue-600/10 via-indigo-600/10 to-purple-600/10 text-blue-700 border border-blue-200/80',
  blue: 'bg-blue-50 text-blue-700 border border-blue-200/80',
  purple: 'bg-purple-50 text-purple-700 border border-purple-200/80',
  emerald: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
  amber: 'bg-amber-50 text-amber-700 border border-amber-200/80',
  glass:
    'bg-white/80 backdrop-blur-md text-slate-700 border border-slate-200/80 shadow-sm',
}

/**
 * Pill badge primitive for status tags, eyebrows, and module indicators.
 */
export function Badge({
  children,
  variant = 'gradient',
  pulse = false,
  icon,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wide',
        variantClasses[variant],
        className,
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-500 opacity-65 motion-reduce:hidden" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
        </span>
      )}
      {icon && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}
