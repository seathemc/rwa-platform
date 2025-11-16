'use client'

import { motion } from 'framer-motion'
import { Rocket, Check, Loader2, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DeploymentStatus = 'idle' | 'deploying' | 'success' | 'error'

interface DeploymentButtonProps {
  onClick: () => void
  status: DeploymentStatus
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

export function DeploymentButton({
  onClick,
  status,
  disabled = false,
  className,
  children = 'Deploy Token'
}: DeploymentButtonProps) {
  const isLoading = status === 'deploying'
  const isSuccess = status === 'success'
  const isError = status === 'error'

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={{ scale: disabled || isLoading ? 1 : 1.05 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.95 }}
      className={cn(
        "relative px-8 py-4 rounded-xl font-semibold",
        "bg-gradient-to-r from-primary-600 to-electric-600",
        "hover:from-primary-500 hover:to-electric-500",
        "shadow-lg shadow-primary-500/50",
        "transform transition-all duration-200",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-primary",
        isSuccess && "from-green-600 to-green-500",
        isError && "from-red-600 to-red-500",
        className
      )}
    >
      <span className="flex items-center justify-center gap-2">
        {isLoading && (
          <Loader2 className="w-5 h-5 animate-spin" />
        )}
        {status === 'idle' && (
          <Rocket className="w-5 h-5" />
        )}
        {isSuccess && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          >
            <Check className="w-5 h-5" />
          </motion.div>
        )}
        {isError && (
          <AlertCircle className="w-5 h-5" />
        )}
        <span>
          {isLoading && 'Deploying...'}
          {status === 'idle' && children}
          {isSuccess && 'Deployed Successfully'}
          {isError && 'Deployment Failed'}
        </span>
      </span>

      {/* Animated gradient overlay on hover */}
      {!disabled && !isLoading && (
        <motion.div
          className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/0 via-white/20 to-white/0"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.6 }}
        />
      )}
    </motion.button>
  )
}
