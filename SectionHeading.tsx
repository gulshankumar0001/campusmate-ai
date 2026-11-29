import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Badge } from './Badge'

interface SectionHeadingProps {
  eyebrow: string
  eyebrowIcon?: ReactNode
  title: string
  highlight?: string
  description: string
  align?: 'center' | 'left'
  className?: string
}

/**
 * Consistent animated section header across all homepage sections.
 */
export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  highlight,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex flex-col gap-4',
        centered ? 'mx-auto max-w-2xl items-center text-center' : 'max-w-2xl items-start text-left',
        className,
      )}
    >
      <Badge variant="gradient" icon={eyebrowIcon}>
        {eyebrow}
      </Badge>

      <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}{' '}
        {highlight && (
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            {highlight}
          </span>
        )}
      </h2>

      <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
        {description}
      </p>
    </motion.div>
  )
}
