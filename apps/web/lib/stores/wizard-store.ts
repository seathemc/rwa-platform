import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TokenConfig, ComplianceAnalysis, UploadedDocument, IdentityConfig, DeploymentConfig } from '../types/token'

interface WizardState {
  // Current step
  currentStep: number
  setCurrentStep: (step: number) => void

  // Token configuration
  tokenConfig: Partial<TokenConfig>
  updateTokenConfig: (config: Partial<TokenConfig>) => void
  resetTokenConfig: () => void

  // Documents
  documents: UploadedDocument[]
  addDocument: (doc: UploadedDocument) => void
  removeDocument: (id: string) => void

  // Compliance analysis
  complianceAnalysis: ComplianceAnalysis | null
  setComplianceAnalysis: (analysis: ComplianceAnalysis) => void

  // Identity configuration
  identityConfig: Partial<IdentityConfig>
  updateIdentityConfig: (config: Partial<IdentityConfig>) => void

  // Deployment configuration
  deploymentConfig: Partial<DeploymentConfig>
  updateDeploymentConfig: (config: Partial<DeploymentConfig>) => void

  // Validation
  isStepValid: (step: number) => boolean
}

const initialTokenConfig: Partial<TokenConfig> = {
  upgradeability: true,
  multiSig: false,
  pausable: true,
  forceTransfer: true,
  dividendDistribution: false,
  multiChain: false,
  jurisdictions: [],
  investorTypes: [],
  transferRestrictions: [],
}

export const useWizardStore = create<WizardState>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      setCurrentStep: (step) => set({ currentStep: step }),

      tokenConfig: initialTokenConfig,
      updateTokenConfig: (config) =>
        set((state) => ({
          tokenConfig: { ...state.tokenConfig, ...config },
        })),
      resetTokenConfig: () => set({ tokenConfig: initialTokenConfig }),

      documents: [],
      addDocument: (doc) =>
        set((state) => ({
          documents: [...state.documents, doc],
        })),
      removeDocument: (id) =>
        set((state) => ({
          documents: state.documents.filter((doc) => doc.id !== id),
        })),

      complianceAnalysis: null,
      setComplianceAnalysis: (analysis) => set({ complianceAnalysis: analysis }),

      identityConfig: {
        provider: 'built-in',
        storageMethod: 'hybrid',
        agents: [],
      },
      updateIdentityConfig: (config) =>
        set((state) => ({
          identityConfig: { ...state.identityConfig, ...config },
        })),

      deploymentConfig: {
        network: 'polygon',
      },
      updateDeploymentConfig: (config) =>
        set((state) => ({
          deploymentConfig: { ...state.deploymentConfig, ...config },
        })),

      isStepValid: (step) => {
        const state = get()
        switch (step) {
          case 0: // Asset type selection
            return !!state.tokenConfig.assetClass
          case 1: // Token details
            return !!(
              state.tokenConfig.name &&
              state.tokenConfig.symbol &&
              state.tokenConfig.totalSupply &&
              state.tokenConfig.pricePerToken &&
              state.tokenConfig.minimumInvestment &&
              state.tokenConfig.jurisdictions &&
              state.tokenConfig.jurisdictions.length > 0 &&
              state.tokenConfig.investorTypes &&
              state.tokenConfig.investorTypes.length > 0
            )
          case 2: // Document upload (optional for now)
            return true // Allow skip for testing
          case 3: // Identity & KYC
            return !!(
              state.identityConfig.provider &&
              state.identityConfig.requiredClaims
            )
          case 4: // Deployment
            return !!(
              state.deploymentConfig.network &&
              state.deploymentConfig.method
            )
          default:
            return false
        }
      },
    }),
    {
      name: 'wizard-storage',
    }
  )
)
