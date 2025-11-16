'use client'

import { useState, useCallback } from 'react'
import { useActiveAccount, useActiveWalletChain } from 'thirdweb/react'
import { ethers } from 'ethers'
import {
  TokenDeploymentService,
  type DeploymentResult,
  type DeploymentProgress,
} from '../services/deployment-service'
import type { TokenConfig, IdentityConfig, ComplianceConfig } from '../stores/wizard-store'

export interface UseTokenDeploymentReturn {
  deploy: (
    tokenConfig: TokenConfig,
    identityConfig: IdentityConfig,
    complianceConfig: ComplianceConfig
  ) => Promise<DeploymentResult>
  isDeploying: boolean
  progress: DeploymentProgress | null
  result: DeploymentResult | null
  error: string | null
}

/**
 * Hook for deploying ERC-3643 tokens using Thirdweb wallet
 */
export function useTokenDeployment(): UseTokenDeploymentReturn {
  const account = useActiveAccount()
  const chain = useActiveWalletChain()

  const [isDeploying, setIsDeploying] = useState(false)
  const [progress, setProgress] = useState<DeploymentProgress | null>(null)
  const [result, setResult] = useState<DeploymentResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const deploy = useCallback(
    async (
      tokenConfig: TokenConfig,
      identityConfig: IdentityConfig,
      complianceConfig: ComplianceConfig
    ): Promise<DeploymentResult> => {
      if (!account) {
        const errorResult = {
          success: false,
          error: 'No wallet connected. Please connect your wallet first.',
        }
        setError(errorResult.error)
        setResult(errorResult)
        return errorResult
      }

      if (!chain) {
        const errorResult = {
          success: false,
          error: 'No chain selected. Please switch to a supported network.',
        }
        setError(errorResult.error)
        setResult(errorResult)
        return errorResult
      }

      setIsDeploying(true)
      setError(null)
      setResult(null)
      setProgress(null)

      try {
        // Get Ethereum provider from window.ethereum
        // Note: Thirdweb v5 handles wallet connections internally
        // We need to access the underlying provider
        if (!window.ethereum) {
          throw new Error('No Ethereum provider found. Please install MetaMask or another wallet.')
        }

        const provider = new ethers.BrowserProvider(window.ethereum)
        const signer = await provider.getSigner()

        // Create deployment service
        const deploymentService = new TokenDeploymentService(
          signer,
          provider,
          (progressUpdate) => {
            console.log('Deployment progress:', progressUpdate)
            setProgress(progressUpdate)
          }
        )

        // Deploy the token
        console.log('Starting deployment...', {
          tokenConfig,
          identityConfig,
          complianceConfig,
        })

        const deploymentResult = await deploymentService.deployToken(
          tokenConfig,
          identityConfig,
          complianceConfig
        )

        console.log('Deployment result:', deploymentResult)

        setResult(deploymentResult)

        if (!deploymentResult.success) {
          setError(deploymentResult.error || 'Deployment failed')
        }

        return deploymentResult
      } catch (err) {
        console.error('Deployment error:', err)
        const errorMessage = err instanceof Error ? err.message : 'Unknown deployment error'
        const errorResult = {
          success: false,
          error: errorMessage,
        }
        setError(errorMessage)
        setResult(errorResult)
        return errorResult
      } finally {
        setIsDeploying(false)
      }
    },
    [account, chain]
  )

  return {
    deploy,
    isDeploying,
    progress,
    result,
    error,
  }
}
