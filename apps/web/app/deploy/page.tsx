'use client'

import { WizardLayout } from '@/components/wizard/wizard-layout'
import { AssetTypeStep } from '@/components/wizard/steps/asset-type-step'
import { TokenDetailsStep } from '@/components/wizard/steps/token-details-step'
import { ComplianceStep } from '@/components/wizard/steps/compliance-step'
import { IdentityKYCStep } from '@/components/wizard/steps/identity-kyc-step'
import { DeploymentStep } from '@/components/wizard/steps/deployment-step'
import { useWizardStore } from '@/lib/stores/wizard-store'

export default function DeployPage() {
  const { currentStep } = useWizardStore()

  return (
    <WizardLayout>
      {currentStep === 0 && <AssetTypeStep />}
      {currentStep === 1 && <TokenDetailsStep />}
      {currentStep === 2 && <ComplianceStep />}
      {currentStep === 3 && <IdentityKYCStep />}
      {currentStep === 4 && <DeploymentStep />}
    </WizardLayout>
  )
}
