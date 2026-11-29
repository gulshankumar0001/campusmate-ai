import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  interactive?: boolean
  glow?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-6',
  lg: 'p-8',
}

/**
 * Light-theme glassmorphism card with subtle border highlight and optional hover lift.
 */
export function GlassCard({
  children,
  interactive = false,
  glow = false,
  padding = 'md',
  className,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      whileHover={interactive ? { y: -5 } : undefined}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className={cn(
        'relative rounded-3xl border border-slate-200/75 bg-white/80 backdrop-blur-xl shadow-[0_12px_40px_-14px_rgba(30,64,175,0.10)]',
        interactive &&
          'transition-all duration-300 hover:border-blue-300/80 hover:bg-white/95 hover:shadow-[0_22px_50px_-14px_rgba(37,99,235,0.18)]',
        glow &&
          'before:pointer-events-none before:absolute before:-inset-px before:-z-10 before:rounded-[inherit] before:bg-gradient-to-br before:from-blue-500/20 before:via-indigo-500/10 before:to-purple-500/20',
        paddingMap[padding],
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}
