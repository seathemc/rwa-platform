'use client'

import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { GlassCard } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { useWizardStore } from '@/lib/stores/wizard-store'
import { ASSET_TEMPLATES, AssetTemplate } from '@/lib/types/token'
import { cn } from '@/lib/utils'

export function AssetTypeStep() {
  const { tokenConfig, updateTokenConfig, setCurrentStep } = useWizardStore()

  const handleSelectTemplate = (template: AssetTemplate) => {
    updateTokenConfig({
      ...template.defaultConfig,
      assetClass: template.assetClass,
    })
  }

  const handleNext = () => {
    if (tokenConfig.assetClass) {
      setCurrentStep(1)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-primary">
          Choose Your Asset Type
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Select a pre-configured template optimized for your asset class, or start from scratch
        </p>
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        {ASSET_TEMPLATES.map((template, index) => {
          const isSelected = tokenConfig.assetClass === template.assetClass

          return (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard
                hover
                className={cn(
                  'p-6 cursor-pointer transition-all duration-300',
                  isSelected && 'ring-2 ring-primary'
                )}
                onClick={() => handleSelectTemplate(template)}
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="text-5xl">{template.icon}</div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                      {template.name}
                      {isSelected && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-5 h-5 rounded-full bg-primary flex items-center justify-center"
                        >
                          <Check className="w-3 h-3 text-white" />
                        </motion.div>
                      )}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {template.description}
                    </p>

                    {/* Features */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium">Jurisdictions:</span>
                        <span>{template.recommendedJurisdictions.join(', ')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium">Required docs:</span>
                        <span>{template.requiredDocuments.length} documents</span>
                      </div>
                    </div>

                    {/* Default settings preview */}
                    {isSelected && template.defaultConfig.transferRestrictions && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-4 pt-4 border-t border-border"
                      >
                        <p className="text-xs font-medium text-muted-foreground mb-2">
                          Pre-configured compliance rules:
                        </p>
                        <ul className="space-y-1">
                          {template.defaultConfig.transferRestrictions.slice(0, 3).map((rule, idx) => (
                            <li key={idx} className="text-xs text-muted-foreground flex items-center gap-2">
                              <span className="w-1 h-1 rounded-full bg-primary" />
                              {rule.description}
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>

      {/* Custom option */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: ASSET_TEMPLATES.length * 0.1 }}
      >
        <GlassCard
          hover
          className={cn(
            'p-6 cursor-pointer',
            tokenConfig.assetClass === 'other' && 'ring-2 ring-primary'
          )}
          onClick={() => updateTokenConfig({ assetClass: 'other' })}
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Custom Configuration</h3>
              <p className="text-muted-foreground text-sm">
                Start from scratch and configure all parameters manually
              </p>
            </div>
            <div className="text-4xl">⚙️</div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Navigation */}
      <div className="flex justify-end pt-8">
        <Button
          onClick={handleNext}
          disabled={!tokenConfig.assetClass}
          size="lg"
          icon={<ChevronRight />}
        >
          Continue to Token Details
        </Button>
      </div>
    </div>
  )
}

function Check({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={3}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  )
}
