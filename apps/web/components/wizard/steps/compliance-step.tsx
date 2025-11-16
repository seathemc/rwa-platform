'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Upload, FileText, X, Loader2, Sparkles } from 'lucide-react'
import { GlassCard, GlassCardContent } from '@/components/ui/glass-card'
import { Button } from '@/components/ui/button'
import { ComplianceScore } from '@/components/ui/compliance-score'
import { useWizardStore } from '@/lib/stores/wizard-store'
import { DocumentCategory, UploadedDocument } from '@/lib/types/token'
import { cn, generateId, formatRelativeTime } from '@/lib/utils'

const DOCUMENT_CATEGORIES: { value: DocumentCategory; label: string }[] = [
  { value: 'offering-memorandum', label: 'Offering Memorandum' },
  { value: 'subscription-agreement', label: 'Subscription Agreement' },
  { value: 'kyc-policy', label: 'KYC/AML Policy' },
  { value: 'transfer-restrictions', label: 'Transfer Restrictions' },
  { value: 'regulatory-approval', label: 'Regulatory Approval' },
  { value: 'legal-opinion', label: 'Legal Opinion' },
  { value: 'other', label: 'Other' },
]

export function ComplianceStep() {
  const {
    documents,
    addDocument,
    removeDocument,
    complianceAnalysis,
    setComplianceAnalysis,
    setCurrentStep,
    updateTokenConfig,
    tokenConfig,
  } = useWizardStore()

  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory>('offering-memorandum')

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const files = Array.from(e.dataTransfer.files)
      files.forEach((file) => {
        const doc: UploadedDocument = {
          id: generateId('doc_'),
          name: file.name,
          type: file.type,
          size: file.size,
          uploadedAt: new Date(),
          category: selectedCategory,
        }
        addDocument(doc)
      })
    },
    [selectedCategory, addDocument]
  )

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    files.forEach((file) => {
      const doc: UploadedDocument = {
        id: generateId('doc_'),
        name: file.name,
        type: file.type,
        size: file.size,
        uploadedAt: new Date(),
        category: selectedCategory,
      }
      addDocument(doc)
    })
  }

  const analyzeDocuments = async () => {
    setIsAnalyzing(true)

    // Simulate AI analysis (in production, this would call your API)
    await new Promise((resolve) => setTimeout(resolve, 3000))

    // Mock analysis result
    const mockAnalysis = {
      status: documents.length >= 3 ? 'pass' : 'warning',
      score: documents.length >= 3 ? 92 : 75,
      findings: [
        {
          id: '1',
          type: 'info' as const,
          title: 'Investor Eligibility Identified',
          description: 'Accredited investors only, minimum $10,000 investment detected',
          documentRef: 'offering-memorandum.pdf',
        },
        {
          id: '2',
          type: 'warning' as const,
          title: 'Transfer Restrictions',
          description: 'Document mentions 12-month lockup period - ensure smart contract enforces this',
          documentRef: 'subscription-agreement.pdf',
        },
        ...(documents.length < 3
          ? [
              {
                id: '3',
                type: 'error' as const,
                title: 'Missing KYC/AML Policy',
                description: 'No KYC/AML policy document found. This is required for compliant token deployment',
              },
            ]
          : []),
      ],
      suggestedConfig: {
        lockupPeriod: 365 * 24 * 60 * 60, // 1 year in seconds
        minimumInvestment: 10000,
        investorTypes: ['accredited' as const],
      },
      legalReview:
        'Documents indicate this is a Regulation D 506(c) offering. Ensure all investors are verified accredited investors. Transfer restrictions must be enforced at the smart contract level.',
      processedAt: new Date(),
    }

    setComplianceAnalysis(mockAnalysis as any)
    setIsAnalyzing(false)
  }

  const applyAiSuggestions = () => {
    if (complianceAnalysis?.suggestedConfig) {
      updateTokenConfig(complianceAnalysis.suggestedConfig)
    }
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-primary mb-2">Compliance Documents</h2>
        <p className="text-muted-foreground">
          Upload your legal documents for AI-powered compliance analysis
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload section - 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          {/* Category selector */}
          <GlassCard className="p-6">
            <h3 className="text-lg font-semibold mb-4">Document Category</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {DOCUMENT_CATEGORIES.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all',
                    selectedCategory === cat.value
                      ? 'bg-primary-500 text-white'
                      : 'bg-dark-tertiary text-muted-foreground hover:bg-dark-border'
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Upload area */}
          <GlassCard
            className={cn(
              'p-8 transition-all',
              isDragging && 'ring-2 ring-primary-500 bg-primary-500/5'
            )}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-500/10">
                <Upload className="w-8 h-8 text-primary-400" />
              </div>
              <div>
                <label className="cursor-pointer">
                  <span className="text-primary-400 font-medium hover:text-primary-300">
                    Click to upload
                  </span>
                  <span className="text-muted-foreground"> or drag and drop</span>
                  <input
                    type="file"
                    className="hidden"
                    multiple
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileSelect}
                  />
                </label>
              </div>
              <p className="text-sm text-muted-foreground">PDF, DOC, DOCX up to 10MB each</p>
            </div>
          </GlassCard>

          {/* Uploaded documents */}
          {documents.length > 0 && (
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-4">Uploaded Documents ({documents.length})</h3>
              <div className="space-y-3">
                <AnimatePresence>
                  {documents.map((doc) => (
                    <motion.div
                      key={doc.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-dark-tertiary/50 border border-white/5"
                    >
                      <FileText className="w-8 h-8 text-primary-400 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">{doc.name}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                          <span>{formatFileSize(doc.size)}</span>
                          <span>•</span>
                          <span className="capitalize">{doc.category.replace(/-/g, ' ')}</span>
                          <span>•</span>
                          <span>{formatRelativeTime(doc.uploadedAt)}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeDocument(doc.id)}
                        className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <X className="w-4 h-4 text-red-400" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Analyze button */}
              <div className="mt-6">
                <Button
                  onClick={analyzeDocuments}
                  disabled={isAnalyzing || documents.length === 0}
                  loading={isAnalyzing}
                  className="w-full"
                  icon={<Sparkles />}
                >
                  {isAnalyzing ? 'Analyzing Documents...' : 'Analyze with AI'}
                </Button>
              </div>
            </GlassCard>
          )}

          {/* Analysis results */}
          {complianceAnalysis && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <GlassCard className="p-6">
                <ComplianceScore
                  score={complianceAnalysis.score}
                  findings={complianceAnalysis.findings}
                />

                {/* Legal review summary */}
                <div className="mt-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/20">
                  <h4 className="text-sm font-medium text-blue-400 mb-2">Legal Review Summary</h4>
                  <p className="text-sm text-muted-foreground">{complianceAnalysis.legalReview}</p>
                </div>

                {/* Apply suggestions */}
                {complianceAnalysis.suggestedConfig && (
                  <div className="mt-4">
                    <Button
                      variant="outline"
                      onClick={applyAiSuggestions}
                      className="w-full"
                    >
                      Apply AI Suggestions to Token Config
                    </Button>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          )}
        </div>

        {/* Info sidebar - 1 column */}
        <div className="lg:col-span-1">
          <div className="sticky top-6 space-y-6">
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-4">How It Works</h3>
              <div className="space-y-4 text-sm">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-xs font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-medium mb-1">Upload Documents</p>
                    <p className="text-muted-foreground">
                      Upload your legal and compliance documents
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-xs font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-medium mb-1">AI Analysis</p>
                    <p className="text-muted-foreground">
                      Our AI extracts compliance rules and requirements
                    </p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-xs font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-medium mb-1">Auto-Configure</p>
                    <p className="text-muted-foreground">
                      Smart contract parameters are automatically configured
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6 bg-yellow-500/5 border-yellow-500/20">
              <h4 className="text-sm font-medium text-yellow-400 mb-2">Important Note</h4>
              <p className="text-xs text-muted-foreground">
                AI analysis is provided as a helpful tool but does not constitute legal advice.
                Always consult with qualified legal counsel before deploying tokens.
              </p>
            </GlassCard>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between pt-8">
        <Button
          variant="secondary"
          onClick={() => setCurrentStep(1)}
          icon={<ChevronLeft />}
        >
          Back
        </Button>
        <Button
          onClick={() => setCurrentStep(3)}
          size="lg"
          icon={<ChevronRight />}
        >
          Continue to Identity & KYC
        </Button>
      </div>
    </div>
  )
}
