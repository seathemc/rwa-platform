'use client'

import { useWizardStore } from '@/lib/stores/wizard-store'
import { Shield, Check } from 'lucide-react'

const KYC_PROVIDERS = [
  { id: 'onfido', name: 'Onfido', description: 'AI-powered identity verification' },
  { id: 'jumio', name: 'Jumio', description: 'ID verification and authentication' },
  { id: 'sumsub', name: 'SumSub', description: 'KYC/AML compliance platform' },
  { id: 'synaps', name: 'Synaps', description: 'Web3-native KYC solution' },
]

const KYC_LEVELS = [
  { id: 1, name: 'Basic', description: 'Email and phone verification' },
  { id: 2, name: 'Standard', description: 'Government ID verification' },
  { id: 3, name: 'Enhanced', description: 'Full KYC with proof of address' },
  { id: 4, name: 'Institutional', description: 'Business verification and AML checks' },
]

export function IdentityKYCStep() {
  const { identityConfig, updateIdentityConfig, setCurrentStep } = useWizardStore()

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Identity & KYC Configuration</h2>
        <p className="text-muted-foreground">
          Configure identity verification and KYC requirements for your token holders
        </p>
      </div>

      {/* KYC Provider */}
      <div>
        <label className="block text-sm font-medium mb-3">
          KYC Provider *
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          {KYC_PROVIDERS.map((provider) => (
            <button
              key={provider.id}
              onClick={() => updateIdentityConfig({ provider: provider.id })}
              className={`rounded-lg border p-4 text-left transition-all ${
                identityConfig.provider === provider.id
                  ? 'border-primary bg-primary/10'
                  : 'hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold">{provider.name}</span>
                {identityConfig.provider === provider.id && (
                  <Check className="h-5 w-5 text-primary" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">{provider.description}</p>
            </button>
          ))}
        </div>
      </div>

      {/* KYC Level */}
      <div>
        <label className="block text-sm font-medium mb-3">
          KYC Verification Level *
        </label>
        <div className="space-y-2">
          {KYC_LEVELS.map((level) => (
            <button
              key={level.id}
              onClick={() => updateIdentityConfig({ kycLevel: level.id })}
              className={`w-full rounded-lg border p-4 text-left transition-all ${
                identityConfig.kycLevel === level.id
                  ? 'border-primary bg-primary/10'
                  : 'hover:border-primary/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{level.name}</span>
                    <span className="text-xs text-muted-foreground">Level {level.id}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{level.description}</p>
                </div>
                {identityConfig.kycLevel === level.id && (
                  <Check className="h-5 w-5 text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accreditation Required */}
      <div className="rounded-lg border p-4">
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id="accreditationRequired"
            checked={identityConfig.accreditationRequired}
            onChange={(e) =>
              updateIdentityConfig({ accreditationRequired: e.target.checked })
            }
            className="mt-1 h-4 w-4 rounded border-gray-300"
          />
          <div className="flex-1">
            <label htmlFor="accreditationRequired" className="font-medium cursor-pointer">
              Require Investor Accreditation
            </label>
            <p className="text-sm text-muted-foreground mt-1">
              Only allow accredited investors to hold this token (applies to US investors)
            </p>
          </div>
        </div>
      </div>

      {/* Country Restrictions */}
      <div>
        <label className="block text-sm font-medium mb-2">
          Restricted Countries (Optional)
        </label>
        <textarea
          placeholder="Enter country codes separated by commas (e.g., US, CN, RU)"
          value={identityConfig.restrictedCountries?.join(', ') || ''}
          onChange={(e) => {
            const countries = e.target.value
              .split(',')
              .map((c) => c.trim())
              .filter(Boolean)
            updateIdentityConfig({ restrictedCountries: countries })
          }}
          className="w-full rounded-md border bg-background px-3 py-2"
          rows={2}
        />
        <p className="text-xs text-muted-foreground mt-1">
          Token transfers to/from these countries will be blocked
        </p>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 pt-6">
        <button
          onClick={() => setCurrentStep(2)}
          className="flex-1 rounded-md border px-4 py-2 font-medium hover:bg-accent"
        >
          Back
        </button>
        <button
          onClick={() => setCurrentStep(4)}
          disabled={!identityConfig.provider || !identityConfig.kycLevel}
          className="flex-1 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue to Deployment
        </button>
      </div>
    </div>
  )
}
