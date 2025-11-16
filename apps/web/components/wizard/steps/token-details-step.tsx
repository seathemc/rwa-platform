'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, DollarSign, Hash, Users, Globe } from 'lucide-react'
import { GlassCard, GlassCardContent, GlassCardHeader } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useWizardStore } from '@/lib/stores/wizard-store'
import { Jurisdiction, InvestorType } from '@/lib/types/token'
import { cn } from '@/lib/utils'

const JURISDICTIONS: { value: Jurisdiction; label: string; flag: string }[] = [
  { value: 'US', label: 'United States', flag: '🇺🇸' },
  { value: 'EU', label: 'European Union', flag: '🇪🇺' },
  { value: 'UK', label: 'United Kingdom', flag: '🇬🇧' },
  { value: 'CH', label: 'Switzerland', flag: '🇨🇭' },
  { value: 'SG', label: 'Singapore', flag: '🇸🇬' },
  { value: 'AE', label: 'UAE', flag: '🇦🇪' },
  { value: 'HK', label: 'Hong Kong', flag: '🇭🇰' },
]

const INVESTOR_TYPES: { value: InvestorType; label: string; description: string }[] = [
  { value: 'retail', label: 'Retail', description: 'General public investors' },
  { value: 'accredited', label: 'Accredited', description: 'High net worth individuals' },
  { value: 'qualified', label: 'Qualified', description: 'Institutional grade investors' },
  { value: 'institutional', label: 'Institutional', description: 'Banks, funds, corporations' },
]

export function TokenDetailsStep() {
  const { tokenConfig, updateTokenConfig, setCurrentStep, isStepValid } = useWizardStore()
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleFieldChange = (field: string, value: any) => {
    updateTokenConfig({ [field]: value })
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const toggleJurisdiction = (jurisdiction: Jurisdiction) => {
    const current = tokenConfig.jurisdictions || []
    const updated = current.includes(jurisdiction)
      ? current.filter(j => j !== jurisdiction)
      : [...current, jurisdiction]
    updateTokenConfig({ jurisdictions: updated })
  }

  const toggleInvestorType = (type: InvestorType) => {
    const current = tokenConfig.investorTypes || []
    const updated = current.includes(type)
      ? current.filter(t => t !== type)
      : [...current, type]
    updateTokenConfig({ investorTypes: updated })
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!tokenConfig.name) newErrors.name = 'Token name is required'
    if (!tokenConfig.symbol) newErrors.symbol = 'Token symbol is required'
    if (!tokenConfig.totalSupply) newErrors.totalSupply = 'Total supply is required'
    if (!tokenConfig.pricePerToken) newErrors.pricePerToken = 'Price per token is required'
    if (!tokenConfig.minimumInvestment) newErrors.minimumInvestment = 'Minimum investment is required'
    if (!tokenConfig.jurisdictions?.length) newErrors.jurisdictions = 'Select at least one jurisdiction'
    if (!tokenConfig.investorTypes?.length) newErrors.investorTypes = 'Select at least one investor type'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validate()) {
      setCurrentStep(2)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">Token Details</h2>
        <p className="text-muted-foreground">
          Configure your token parameters and compliance settings
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main form - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <GlassCard>
            <GlassCardHeader>
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Hash className="w-5 h-5 text-primary" />
                Basic Information
              </h3>
            </GlassCardHeader>
            <GlassCardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Token Name"
                  placeholder="e.g., Manhattan Real Estate Fund"
                  value={tokenConfig.name || ''}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  error={errors.name}
                  required
                />
                <Input
                  label="Token Symbol"
                  placeholder="e.g., MREF"
                  value={tokenConfig.symbol || ''}
                  onChange={(e) => handleFieldChange('symbol', e.target.value.toUpperCase())}
                  error={errors.symbol}
                  required
                />
              </div>
              <Input
                label="Description (Optional)"
                placeholder="Brief description of the tokenized asset"
                value={tokenConfig.description || ''}
                onChange={(e) => handleFieldChange('description', e.target.value)}
              />
            </GlassCardContent>
          </GlassCard>

          {/* Token Economics */}
          <GlassCard>
            <GlassCardHeader>
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Token Economics
              </h3>
            </GlassCardHeader>
            <GlassCardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  label="Total Supply"
                  type="number"
                  placeholder="1000000"
                  value={tokenConfig.totalSupply || ''}
                  onChange={(e) => handleFieldChange('totalSupply', e.target.value)}
                  error={errors.totalSupply}
                  helperText="Total number of tokens to mint"
                  required
                />
                <Input
                  label="Price Per Token"
                  type="number"
                  step="0.01"
                  placeholder="100.00"
                  value={tokenConfig.pricePerToken || ''}
                  onChange={(e) => handleFieldChange('pricePerToken', parseFloat(e.target.value))}
                  error={errors.pricePerToken}
                  icon={<DollarSign className="w-4 h-4" />}
                  required
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    Currency <span className="text-red-400">*</span>
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {['USD', 'EUR', 'GBP', 'CHF'].map((curr) => (
                      <button
                        key={curr}
                        onClick={() => handleFieldChange('currency', curr)}
                        className={cn(
                          'px-3 py-2 rounded-lg text-sm font-medium transition-all',
                          tokenConfig.currency === curr
                            ? 'bg-primary text-white'
                            : 'bg-card text-muted-foreground hover:bg-muted'
                        )}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>
                </div>
                <Input
                  label="Minimum Investment"
                  type="number"
                  placeholder="1000"
                  value={tokenConfig.minimumInvestment || ''}
                  onChange={(e) => handleFieldChange('minimumInvestment', parseFloat(e.target.value))}
                  error={errors.minimumInvestment}
                  helperText="Minimum investment amount"
                  icon={<DollarSign className="w-4 h-4" />}
                  required
                />
              </div>
            </GlassCardContent>
          </GlassCard>

          {/* Jurisdictions */}
          <GlassCard>
            <GlassCardHeader>
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Allowed Jurisdictions
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Select jurisdictions where investors can participate
              </p>
            </GlassCardHeader>
            <GlassCardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {JURISDICTIONS.map((jurisdiction) => {
                  const isSelected = tokenConfig.jurisdictions?.includes(jurisdiction.value)
                  return (
                    <button
                      key={jurisdiction.value}
                      onClick={() => toggleJurisdiction(jurisdiction.value)}
                      className={cn(
                        'p-4 rounded-xl border-2 transition-all text-left',
                        isSelected
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <div className="text-3xl mb-2">{jurisdiction.flag}</div>
                      <div className="text-sm font-medium">{jurisdiction.label}</div>
                    </button>
                  )
                })}
              </div>
              {errors.jurisdictions && (
                <p className="text-sm text-red-400 mt-2">{errors.jurisdictions}</p>
              )}
            </GlassCardContent>
          </GlassCard>

          {/* Investor Types */}
          <GlassCard>
            <GlassCardHeader>
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                Eligible Investor Types
              </h3>
            </GlassCardHeader>
            <GlassCardContent>
              <div className="space-y-3">
                {INVESTOR_TYPES.map((type) => {
                  const isSelected = tokenConfig.investorTypes?.includes(type.value)
                  return (
                    <button
                      key={type.value}
                      onClick={() => toggleInvestorType(type.value)}
                      className={cn(
                        'w-full p-4 rounded-xl border-2 transition-all text-left',
                        isSelected
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{type.label}</div>
                          <div className="text-sm text-muted-foreground">{type.description}</div>
                        </div>
                        {isSelected && (
                          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-4 h-4 text-white" />
                          </div>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
              {errors.investorTypes && (
                <p className="text-sm text-red-400 mt-2">{errors.investorTypes}</p>
              )}
            </GlassCardContent>
          </GlassCard>
        </div>

        {/* Summary sidebar - 1 column */}
        <div className="lg:col-span-1">
          <div className="sticky top-6">
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-4">Token Summary</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Name:</span>
                  <p className="font-medium mt-1">
                    {tokenConfig.name || <span className="text-muted-foreground">Not set</span>}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Symbol:</span>
                  <p className="font-medium mt-1">
                    {tokenConfig.symbol || <span className="text-muted-foreground">Not set</span>}
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <span className="text-muted-foreground">Total Value:</span>
                  <p className="text-2xl font-bold text-primary mt-1">
                    {tokenConfig.totalSupply && tokenConfig.pricePerToken
                      ? `$${(parseFloat(tokenConfig.totalSupply) * tokenConfig.pricePerToken).toLocaleString()}`
                      : '$0'}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Min. Investment:</span>
                  <p className="font-medium mt-1">
                    {tokenConfig.minimumInvestment
                      ? `$${tokenConfig.minimumInvestment.toLocaleString()}`
                      : 'Not set'}
                  </p>
                </div>
                <div className="border-t border-border pt-4">
                  <span className="text-muted-foreground">Jurisdictions:</span>
                  <p className="font-medium mt-1">
                    {tokenConfig.jurisdictions?.length || 0} selected
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Investor Types:</span>
                  <p className="font-medium mt-1">
                    {tokenConfig.investorTypes?.length || 0} selected
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-8">
        <Button
          variant="secondary"
          onClick={() => setCurrentStep(0)}
          icon={<ChevronLeft />}
        >
          Back
        </Button>
        <Button
          onClick={handleNext}
          disabled={!isStepValid(1)}
          size="lg"
          icon={<ChevronRight />}
        >
          Continue to Compliance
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
