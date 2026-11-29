import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'glass' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: ReactNode
  rightIcon?: ReactNode
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'group relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white shadow-[0_10px_28px_-6px_rgba(37,99,235,0.48)] hover:shadow-[0_16px_36px_-6px_rgba(124,58,237,0.52)] border border-white/20',
  secondary:
    'bg-white text-slate-800 border border-slate-200/90 shadow-sm hover:border-blue-300 hover:text-blue-700 hover:bg-blue-50/40',
  glass:
    'bg-white/75 backdrop-blur-xl text-slate-800 border border-white/90 shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:bg-white hover:border-blue-200/80 hover:text-blue-700',
  ghost:
    'bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/80',
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'h-9 px-4 text-xs rounded-xl gap-1.5',
  md: 'h-11 px-5 text-sm rounded-2xl gap-2',
  lg: 'h-13 px-7 text-base rounded-2xl gap-2.5',
}

/**
 * Reusable interactive button primitive with tactile Motion micro-interactions.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center font-semibold tracking-tight transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    >
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full motion-reduce:hidden"
        />
      )}
      {leftIcon && <span className="relative z-10 shrink-0">{leftIcon}</span>}
      <span className="relative z-10">{children}</span>
      {rightIcon && (
        <span className="relative z-10 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      )}
    </motion.button>
  )
}
