export type AssetClass =
  | 'real-estate'
  | 'private-credit'
  | 'commodities'
  | 'treasury-bills'
  | 'carbon-credits'
  | 'art-collectibles'
  | 'equity'
  | 'debt'
  | 'other'

export type Jurisdiction =
  | 'US'
  | 'EU'
  | 'UK'
  | 'CH' // Switzerland
  | 'SG' // Singapore
  | 'AE' // UAE
  | 'HK' // Hong Kong
  | 'other'

export type InvestorType =
  | 'retail'
  | 'accredited'
  | 'qualified'
  | 'institutional'

export type TransferRestriction =
  | 'kyc-required'
  | 'accreditation-required'
  | 'jurisdiction-restricted'
  | 'lockup-period'
  | 'max-holders'
  | 'min-holding-period'
  | 'whitelist-only'

export interface TransferRule {
  type: TransferRestriction
  value?: string | number
  description: string
}

export interface TokenConfig {
  // Basic info
  name: string
  symbol: string
  assetClass: AssetClass
  description?: string

  // Token economics
  totalSupply: string
  pricePerToken: number
  currency: 'USD' | 'EUR' | 'CHF' | 'GBP'
  minimumInvestment: number

  // Compliance
  jurisdictions: Jurisdiction[]
  investorTypes: InvestorType[]
  transferRestrictions: TransferRule[]
  lockupPeriod?: number // in seconds
  maxHolders?: number

  // Advanced features
  upgradeability: boolean
  multiSig: boolean
  pausable: boolean
  forceTransfer: boolean // for court orders/regulatory actions
  dividendDistribution: boolean

  // Multi-chain
  multiChain: boolean
  targetChains?: string[]

  // Documents
  documents?: UploadedDocument[]
}

export interface UploadedDocument {
  id: string
  name: string
  type: string
  size: number
  uploadedAt: Date
  ipfsHash?: string
  category: DocumentCategory
}

export type DocumentCategory =
  | 'offering-memorandum'
  | 'subscription-agreement'
  | 'kyc-policy'
  | 'transfer-restrictions'
  | 'regulatory-approval'
  | 'legal-opinion'
  | 'other'

export interface ComplianceAnalysis {
  status: 'pass' | 'warning' | 'fail'
  score: number
  findings: ComplianceFinding[]
  suggestedConfig: Partial<TokenConfig>
  legalReview: string
  processedAt: Date
}

export interface ComplianceFinding {
  id: string
  type: 'error' | 'warning' | 'info'
  title: string
  description: string
  documentRef?: string
  lineNumber?: number
  suggestion?: string
}

export interface IdentityConfig {
  provider: 'built-in' | 'sumsub' | 'persona' | 'chainalysis'
  requiredClaims: {
    kycLevel: 1 | 2 | 3
    accreditation: boolean
    countryRestrictions: string[]
    maxInvestment?: number
  }
  storageMethod: 'onchain' | 'hybrid' | 'zk-proof'
  agents: string[] // Ethereum addresses
}

export type DeploymentMethod =
  | { type: 'direct'; wallet: 'metamask' | 'walletconnect' }
  | { type: 'fireblocks'; vaultId: string; apiKey: string }
  | { type: 'multisig'; owners: string[]; threshold: number }
  | { type: 'rwa-xyz'; registryId: string }

export interface DeploymentConfig {
  network: string
  method: DeploymentMethod
  gasLimit?: number
  maxPriorityFeePerGas?: string
  maxFeePerGas?: string
}

export interface DeployedToken {
  id: string
  config: TokenConfig
  deployment: DeploymentConfig

  // Contract addresses
  contracts: {
    token: string
    identityRegistry: string
    compliance: string
    wrapper?: string // ERC-7943 if multi-chain
  }

  // Deployment info
  chain: string
  deployedAt: Date
  deploymentTx: string
  deployer: string

  // Status
  status: 'deploying' | 'deployed' | 'verified' | 'failed'

  // RWA.xyz integration
  rwaXyzRegistered: boolean
  rwaXyzId?: string

  // Analytics
  holders?: number
  totalTransfers?: number
  marketCap?: number
}

export interface AssetTemplate {
  id: string
  name: string
  description: string
  assetClass: AssetClass
  icon: string
  defaultConfig: Partial<TokenConfig>
  requiredDocuments: DocumentCategory[]
  recommendedJurisdictions: Jurisdiction[]
}

// Pre-built templates
export const ASSET_TEMPLATES: AssetTemplate[] = [
  {
    id: 'real-estate',
    name: 'Real Estate',
    description: 'Tokenize commercial or residential property',
    assetClass: 'real-estate',
    icon: '🏢',
    defaultConfig: {
      assetClass: 'real-estate',
      currency: 'USD',
      investorTypes: ['accredited', 'qualified', 'institutional'],
      transferRestrictions: [
        { type: 'kyc-required', description: 'All holders must complete KYC' },
        { type: 'accreditation-required', description: 'Accredited investors only' },
        { type: 'lockup-period', value: 365 * 24 * 60 * 60, description: '1 year lockup period' }
      ],
      pausable: true,
      forceTransfer: true,
      dividendDistribution: true
    },
    requiredDocuments: [
      'offering-memorandum',
      'subscription-agreement',
      'kyc-policy',
      'legal-opinion'
    ],
    recommendedJurisdictions: ['US', 'EU', 'UK']
  },
  {
    id: 'private-credit',
    name: 'Private Credit',
    description: 'Tokenize debt instruments and credit facilities',
    assetClass: 'private-credit',
    icon: '💰',
    defaultConfig: {
      assetClass: 'private-credit',
      currency: 'USD',
      investorTypes: ['qualified', 'institutional'],
      transferRestrictions: [
        { type: 'kyc-required', description: 'KYC verification required' },
        { type: 'whitelist-only', description: 'Whitelist-only transfers' }
      ],
      pausable: true,
      dividendDistribution: true
    },
    requiredDocuments: [
      'offering-memorandum',
      'subscription-agreement',
      'kyc-policy'
    ],
    recommendedJurisdictions: ['US', 'CH', 'SG']
  },
  {
    id: 'treasury-bills',
    name: 'Treasury Bills',
    description: 'Tokenized government-backed securities',
    assetClass: 'treasury-bills',
    icon: '🏛️',
    defaultConfig: {
      assetClass: 'treasury-bills',
      currency: 'USD',
      investorTypes: ['retail', 'accredited', 'qualified', 'institutional'],
      transferRestrictions: [
        { type: 'kyc-required', description: 'KYC verification required' }
      ],
      pausable: false,
      dividendDistribution: true
    },
    requiredDocuments: [
      'offering-memorandum',
      'regulatory-approval'
    ],
    recommendedJurisdictions: ['US']
  },
  {
    id: 'carbon-credits',
    name: 'Carbon Credits',
    description: 'Tokenize verified carbon offset credits',
    assetClass: 'carbon-credits',
    icon: '🌱',
    defaultConfig: {
      assetClass: 'carbon-credits',
      currency: 'USD',
      investorTypes: ['retail', 'accredited', 'institutional'],
      transferRestrictions: [
        { type: 'kyc-required', description: 'KYC verification required' }
      ],
      pausable: true,
      forceTransfer: false
    },
    requiredDocuments: [
      'offering-memorandum',
      'regulatory-approval'
    ],
    recommendedJurisdictions: ['EU', 'US', 'CH']
  }
]
