import { createThirdwebClient, defineChain } from 'thirdweb'
import { sepolia, polygon, base } from 'thirdweb/chains'

const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID

if (!clientId) {
  console.warn('Missing NEXT_PUBLIC_THIRDWEB_CLIENT_ID - wallet features will be limited')
}

export const client = createThirdwebClient({
  clientId: clientId || 'demo-client-id', // Use demo for development
})

// Supported chains for deployment
export const supportedChains = [
  sepolia,
  polygon,
  base,
]

// Chain configs
export const chainConfig = {
  sepolia: {
    id: 11155111,
    name: 'Sepolia',
    rpc: process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || 'https://rpc.sepolia.org',
    nativeCurrency: { name: 'Sepolia ETH', symbol: 'ETH', decimals: 18 },
  },
  polygon: {
    id: 137,
    name: 'Polygon',
    rpc: process.env.NEXT_PUBLIC_POLYGON_RPC_URL || 'https://polygon-rpc.com',
    nativeCurrency: { name: 'MATIC', symbol: 'MATIC', decimals: 18 },
  },
  base: {
    id: 8453,
    name: 'Base',
    rpc: process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://mainnet.base.org',
    nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
  },
}

// Get chain by ID
export function getChainById(chainId: number) {
  switch (chainId) {
    case 11155111:
      return sepolia
    case 137:
      return polygon
    case 8453:
      return base
    default:
      return sepolia
  }
}
