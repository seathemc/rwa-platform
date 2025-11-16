'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useWizardStore } from '@/lib/stores/wizard-store'
import { Sidebar } from '@/components/sidebar'
import { ThemeToggle } from '@/components/theme-toggle'
import { WalletConnect } from '@/components/wallet-connect'
import { Web3Provider } from '@/components/providers/web3-provider'

const STEPS = [
  { id: 0, name: 'Asset Type', description: 'Choose your RWA template' },
  { id: 1, name: 'Token Details', description: 'Configure token parameters' },
  { id: 2, name: 'Compliance', description: 'Upload & analyze documents' },
  { id: 3, name: 'Identity & KYC', description: 'Set up investor verification' },
  { id: 4, name: 'Deploy', description: 'Deploy your token' },
]

interface WizardLayoutProps {
  children: React.ReactNode
}

export function WizardLayout({ children }: WizardLayoutProps) {
  const { currentStep, setCurrentStep, isStepValid } = useWizardStore()

  return (
    <Web3Provider>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
      <div className="flex-1 ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex h-14 items-center justify-between px-6">
            <h1 className="text-lg font-semibold">Deploy Token</h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </header>

        {/* Progress Steps */}
        <div className="border-b border-border bg-muted/50">
          <div className="px-6 py-6">
            <nav aria-label="Progress">
              <ol className="flex items-center justify-between">
                {STEPS.map((step, stepIdx) => {
                  const isComplete = currentStep > step.id
                  const isCurrent = currentStep === step.id
                  const isAccessible = stepIdx === 0 || isStepValid(stepIdx - 1)

                  return (
                    <li
                      key={step.id}
                      className={cn(
                        'relative flex-1',
                        stepIdx !== STEPS.length - 1 && 'pr-8 sm:pr-20'
                      )}
                    >
                      {/* Progress line */}
                      {stepIdx !== STEPS.length - 1 && (
                        <div
                          className="absolute top-4 left-0 w-full h-0.5"
                          style={{ left: 'calc(50% + 20px)', width: 'calc(100% - 40px)' }}
                        >
                          <div className="h-full bg-border">
                            <motion.div
                              className="h-full bg-gradient-to-r from-primary to-primary"
                              initial={{ width: 0 }}
                              animate={{ width: isComplete ? '100%' : '0%' }}
                              transition={{ duration: 0.5 }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Step button */}
                      <button
                        onClick={() => isAccessible && setCurrentStep(step.id)}
                        disabled={!isAccessible}
                        className={cn(
                          'relative flex flex-col items-center group',
                          !isAccessible && 'cursor-not-allowed opacity-50'
                        )}
                      >
                        {/* Circle */}
                        <div
                          className={cn(
                            'w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all',
                            isComplete &&
                              'bg-primary border-primary',
                            isCurrent &&
                              'border-primary bg-primary/10 ring-4 ring-primary/10',
                            !isComplete &&
                              !isCurrent &&
                              'border-border bg-background group-hover:border-primary/50'
                          )}
                        >
                          {isComplete ? (
                            <Check className="w-4 h-4 text-primary-foreground" />
                          ) : (
                            <span
                              className={cn(
                                'text-sm font-semibold',
                                isCurrent ? 'text-primary' : 'text-muted-foreground'
                              )}
                            >
                              {step.id + 1}
                            </span>
                          )}
                        </div>

                        {/* Label */}
                        <div className="mt-3 text-center">
                          <p
                            className={cn(
                              'text-sm font-medium',
                              isCurrent ? 'text-foreground' : 'text-muted-foreground'
                            )}
                          >
                            {step.name}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1 leading-tight hidden sm:block">
                            {step.description}
                          </p>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </nav>
          </div>
        </div>

        {/* Main content */}
        <main className="max-w-7xl mx-auto px-6 py-12">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
    </Web3Provider>
  )
}
