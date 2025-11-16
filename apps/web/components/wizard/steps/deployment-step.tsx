'use client'

import { useState } from 'react'
import { useWizardStore } from '@/lib/stores/wizard-store'
import { useTokenDeployment } from '@/lib/hooks/use-token-deployment'
import { useActiveAccount } from 'thirdweb/react'
import { Rocket, CheckCircle2, AlertCircle, Loader2, ExternalLink } from 'lucide-react'
import Link from 'next/link'

export function DeploymentStep() {
  const account = useActiveAccount()
  const {
    tokenConfig,
    identityConfig,
    complianceAnalysis,
    setCurrentStep,
  } = useWizardStore()

  const { deploy, isDeploying, progress, result, error } = useTokenDeployment()
  const [showSuccess, setShowSuccess] = useState(false)

  async function handleDeploy() {
    const deploymentResult = await deploy(
      tokenConfig,
      identityConfig,
      complianceAnalysis
    )

    if (deploymentResult.success) {
      setShowSuccess(true)
    }
  }

  if (showSuccess && result?.success) {
    return (
      <div className="space-y-8">
        <div className="text-center py-12">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold mb-2">Token Deployed Successfully!</h2>
          <p className="text-muted-foreground">
            Your ERC-3643 security token is now live on the blockchain
          </p>
        </div>

        <div className="rounded-lg border bg-card p-6 space-y-4">
          <h3 className="font-semibold text-lg mb-4">Contract Addresses</h3>

          <div className="space-y-3">
            <div>
              <div className="text-sm text-muted-foreground mb-1">Token Contract</div>
              <div className="font-mono text-sm bg-muted px-3 py-2 rounded flex items-center justify-between">
                <span className="truncate">{result.contractAddresses?.token}</span>
                <button className="ml-2 text-primary hover:text-primary/80">
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <div className="text-sm text-muted-foreground mb-1">Identity Registry</div>
              <div className="font-mono text-sm bg-muted px-3 py-2 rounded flex items-center justify-between">
                <span className="truncate">{result.contractAddresses?.identityRegistry}</span>
                <button className="ml-2 text-primary hover:text-primary/80">
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div>
              <div className="text-sm text-muted-foreground mb-1">Compliance Contract</div>
              <div className="font-mono text-sm bg-muted px-3 py-2 rounded flex items-center justify-between">
                <span className="truncate">{result.contractAddresses?.compliance}</span>
                <button className="ml-2 text-primary hover:text-primary/80">
                  <ExternalLink className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/dashboard" className="w-full">
            <button className="w-full rounded-md border px-4 py-2 font-medium hover:bg-accent">
              Go to Dashboard
            </button>
          </Link>
          <Link href="/orchestrate" className="w-full">
            <button className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90">
              Manage Token
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Deploy Token</h2>
        <p className="text-muted-foreground">
          Review your configuration and deploy your security token to the blockchain
        </p>
      </div>

      {/* Configuration Summary */}
      <div className="rounded-lg border bg-card p-6 space-y-4">
        <h3 className="font-semibold text-lg">Token Configuration</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Token Name</div>
            <div className="font-medium">{tokenConfig.name}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Symbol</div>
            <div className="font-medium">{tokenConfig.symbol}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Asset Class</div>
            <div className="font-medium">{tokenConfig.assetClass}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground mb-1">Total Supply</div>
            <div className="font-medium">{tokenConfig.totalSupply?.toLocaleString()}</div>
          </div>
        </div>

        <div className="pt-2 border-t">
          <div className="text-sm text-muted-foreground mb-1">Description</div>
          <div className="text-sm">{tokenConfig.description}</div>
        </div>
      </div>

      {/* Compliance Summary */}
      <div className="rounded-lg border bg-card p-6 space-y-3">
        <h3 className="font-semibold text-lg">Compliance Configuration</h3>

        <div className="space-y-2 text-sm">
          {complianceAnalysis && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Compliance Status</span>
              <span className="font-medium capitalize">{complianceAnalysis.status}</span>
            </div>
          )}
          {identityConfig?.kycLevel && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">KYC Level</span>
              <span className="font-medium">Level {identityConfig.kycLevel}</span>
            </div>
          )}
          {identityConfig?.accreditationRequired && (
            <div className="flex justify-between">
              <span className="text-muted-foreground">Accreditation</span>
              <span className="font-medium">Required</span>
            </div>
          )}
        </div>
      </div>

      {/* Wallet Connection */}
      {!account ? (
        <div className="rounded-lg border border-yellow-500/50 bg-yellow-500/10 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
            <div>
              <div className="font-medium text-yellow-900 dark:text-yellow-200">
                Wallet Not Connected
              </div>
              <p className="text-sm text-yellow-800 dark:text-yellow-300 mt-1">
                Please connect your wallet to deploy the token contracts
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border bg-card p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-muted-foreground">Connected Wallet</div>
              <div className="font-mono text-sm mt-1">{account.address}</div>
            </div>
            <CheckCircle2 className="h-5 w-5 text-green-500" />
          </div>
        </div>
      )}

      {/* Deployment Progress */}
      {isDeploying && progress && (
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <Loader2 className="h-5 w-5 animate-spin text-primary" />
            <div>
              <div className="font-semibold">{progress.message}</div>
              {progress.txHash && (
                <div className="text-xs text-muted-foreground mt-1 font-mono">
                  {progress.txHash}
                </div>
              )}
            </div>
          </div>

          {/* Progress Steps */}
          <div className="space-y-2">
            <div className={`flex items-center gap-2 text-sm ${progress.stage === 'identity' || progress.stage === 'compliance' || progress.stage === 'token' || progress.stage === 'complete' ? 'text-green-600' : 'text-muted-foreground'}`}>
              {progress.stage !== 'identity' && progress.stage !== 'compliance' && progress.stage !== 'token' && progress.stage !== 'complete' ? (
                <div className="h-4 w-4 rounded-full border-2" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              <span>Deploy Identity Registry</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${progress.stage === 'compliance' || progress.stage === 'token' || progress.stage === 'complete' ? 'text-green-600' : 'text-muted-foreground'}`}>
              {progress.stage === 'compliance' || progress.stage === 'token' || progress.stage === 'complete' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <div className="h-4 w-4 rounded-full border-2" />
              )}
              <span>Deploy Compliance Contract</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${progress.stage === 'token' || progress.stage === 'complete' ? 'text-green-600' : 'text-muted-foreground'}`}>
              {progress.stage === 'token' || progress.stage === 'complete' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <div className="h-4 w-4 rounded-full border-2" />
              )}
              <span>Deploy Token Contract</span>
            </div>
            <div className={`flex items-center gap-2 text-sm ${progress.stage === 'complete' ? 'text-green-600' : 'text-muted-foreground'}`}>
              {progress.stage === 'complete' ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <div className="h-4 w-4 rounded-full border-2" />
              )}
              <span>Configure Compliance Rules</span>
            </div>
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="rounded-lg border border-red-500/50 bg-red-500/10 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
            <div>
              <div className="font-medium text-red-900 dark:text-red-200">
                Deployment Failed
              </div>
              <p className="text-sm text-red-800 dark:text-red-300 mt-1">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex gap-4 pt-6">
        <button
          onClick={() => setCurrentStep(3)}
          disabled={isDeploying}
          className="flex-1 rounded-md border px-4 py-2 font-medium hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Back
        </button>
        <button
          onClick={handleDeploy}
          disabled={!account || isDeploying}
          className="flex-1 rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isDeploying ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Deploying...
            </>
          ) : (
            <>
              <Rocket className="h-4 w-4" />
              Deploy Token
            </>
          )}
        </button>
      </div>
    </div>
  )
}
