import { animate, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface AnimatedCounterProps {
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
}

/**
 * Smooth viewport-triggered numeric counter respecting reduced motion.
 */
export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.5,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.4 })
  const prefersReducedMotion = useReducedMotion()
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return

    const controls = animate(0, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setAnimatedValue(latest),
    })

    return () => controls.stop()
  }, [isInView, value, duration, prefersReducedMotion])

  const shownValue = prefersReducedMotion ? value : animatedValue
  const formatted =
    decimals > 0
      ? shownValue.toFixed(decimals)
      : Math.round(shownValue).toLocaleString()

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}
