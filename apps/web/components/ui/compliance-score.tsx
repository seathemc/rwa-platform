'use client'

import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface ComplianceFinding {
  id: string
  type: 'error' | 'warning' | 'info'
  title: string
  description: string
  documentRef?: string
}

interface ComplianceScoreProps {
  score: number
  findings: ComplianceFinding[]
  className?: string
}

export function ComplianceScore({ score, findings, className }: ComplianceScoreProps) {
  const status = score >= 90 ? 'success' : score >= 70 ? 'warning' : 'error'
  const color = {
    success: '#10B981',
    warning: '#F59E0B',
    error: '#EF4444'
  }[status]

  const radius = 40
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - score / 100)

  return (
    <div className={cn("space-y-6", className)}>
      {/* Score Circle */}
      <div className="flex items-center gap-6">
        <div className="relative w-28 h-28">
          {/* Background circle */}
          <svg className="transform -rotate-90 w-28 h-28">
            <circle
              cx="56"
              cy="56"
              r={radius}
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-white/10"
            />
            {/* Progress circle */}
            <motion.circle
              cx="56"
              cy="56"
              r={radius}
              stroke={color}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </svg>

          {/* Score text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              className="text-3xl font-bold"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.3 }}
            >
              {score}
            </motion.span>
            <span className="text-xs text-text-muted">Score</span>
          </div>

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 rounded-full blur-xl"
            style={{ backgroundColor: color }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            transition={{ duration: 1 }}
          />
        </div>

        {/* Status info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-semibold">Compliance Score</h3>
            {status === 'success' && <CheckCircle className="w-5 h-5 text-green-400" />}
            {status === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-400" />}
            {status === 'error' && <AlertCircle className="w-5 h-5 text-red-400" />}
          </div>
          <p className="text-sm text-text-secondary">
            {findings.length === 0
              ? 'All compliance checks passed'
              : `${findings.length} ${findings.length === 1 ? 'item' : 'items'} flagged for review`
            }
          </p>
          <div className="mt-2">
            <span className={cn(
              "inline-flex px-3 py-1 rounded-full text-xs font-medium",
              status === 'success' && "bg-green-500/10 text-green-400 border border-green-500/20",
              status === 'warning' && "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20",
              status === 'error' && "bg-red-500/10 text-red-400 border border-red-500/20"
            )}>
              {status === 'success' && 'Ready to Deploy'}
              {status === 'warning' && 'Review Required'}
              {status === 'error' && 'Action Needed'}
            </span>
          </div>
        </div>
      </div>

      {/* Findings list */}
      {findings.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-3"
        >
          <h4 className="text-sm font-medium text-text-secondary">Findings</h4>
          <div className="space-y-2">
            {findings.map((finding, index) => (
              <motion.div
                key={finding.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className={cn(
                  "p-4 rounded-xl border",
                  finding.type === 'error' && "bg-red-500/5 border-red-500/20",
                  finding.type === 'warning' && "bg-yellow-500/5 border-yellow-500/20",
                  finding.type === 'info' && "bg-blue-500/5 border-blue-500/20"
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {finding.type === 'error' && <AlertCircle className="w-4 h-4 text-red-400" />}
                    {finding.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-400" />}
                    {finding.type === 'info' && <CheckCircle className="w-4 h-4 text-blue-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h5 className="text-sm font-medium mb-1">{finding.title}</h5>
                    <p className="text-xs text-text-muted">{finding.description}</p>
                    {finding.documentRef && (
                      <p className="text-xs text-primary-400 mt-1">
                        Reference: {finding.documentRef}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
