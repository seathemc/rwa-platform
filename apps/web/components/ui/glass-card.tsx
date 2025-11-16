'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
}

export function GlassCard({
  children,
  className,
  hover = false,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className={cn(
        "rounded-2xl backdrop-blur-xl",
        "bg-gradient-to-br from-white/5 to-white/[0.02]",
        "border border-white/10",
        "shadow-2xl",
        hover && "hover:bg-white/[0.08] transition-all duration-300 cursor-pointer",
        glow && "shadow-primary-500/10 hover:shadow-primary-500/20",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function GlassCardHeader({
  children,
  className
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("px-6 py-4 border-b border-white/10", className)}>
      {children}
    </div>
  )
}

export function GlassCardContent({
  children,
  className
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("p-6", className)}>
      {children}
    </div>
  )
}

export function GlassCardFooter({
  children,
  className
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={cn("px-6 py-4 border-t border-white/10", className)}>
      {children}
    </div>
  )
}
