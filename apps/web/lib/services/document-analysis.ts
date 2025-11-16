import OpenAI from 'openai'
import { ComplianceAnalysis, ComplianceFinding, TokenConfig, UploadedDocument } from '../types/token'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

/**
 * Extract text from documents (simplified - in production use pdf-parse, mammoth, etc.)
 */
async function extractDocumentText(documents: UploadedDocument[]): Promise<string> {
  // In production, this would:
  // 1. Fetch documents from storage
  // 2. Use pdf-parse for PDFs
  // 3. Use mammoth for DOCX files
  // 4. Concatenate all extracted text

  // For now, return a mock document text
  return `
OFFERING MEMORANDUM
XYZ Real Estate Investment Fund

IMPORTANT NOTICE
This offering is being made pursuant to Regulation D, Rule 506(c) under the Securities Act of 1933.

INVESTMENT TERMS
Minimum Investment: $25,000
Maximum Number of Investors: 99
Offering Amount: $10,000,000

INVESTOR ELIGIBILITY
This offering is only available to accredited investors as defined under Rule 501 of Regulation D.
All investors must provide verification of accredited investor status.

TRANSFER RESTRICTIONS
Securities purchased in this offering are subject to the following restrictions:
- 12-month lockup period from date of purchase
- Transfers only permitted to other accredited investors
- All transfers subject to compliance review
- Maximum of 99 holders at any time

KYC/AML REQUIREMENTS
All investors must complete Know Your Customer (KYC) verification including:
- Identity verification
- Source of funds verification
- PEP screening
- Sanctions list screening

JURISDICTION
This offering is available to U.S. residents only.
Securities may not be offered or sold to residents of sanctioned countries.

TAX TREATMENT
Investors will receive K-1 forms for tax reporting purposes.
Distributions are expected quarterly subject to available cash flow.
  `
}

/**
 * Analyze compliance documents using AI
 */
export async function analyzeComplianceDocuments(
  documents: UploadedDocument[],
  jurisdiction: string,
  tokenConfig: Partial<TokenConfig>
): Promise<ComplianceAnalysis> {
  try {
    // Extract text from documents
    const documentText = await extractDocumentText(documents)

    // Build comprehensive prompt for AI analysis
    const systemPrompt = `You are an expert securities lawyer and compliance analyst specializing in tokenized securities and Real-World Assets (RWA). Your role is to analyze legal documents for blockchain token offerings and extract compliance requirements.

Analyze the provided offering documents for jurisdiction: ${jurisdiction}

Extract and identify:
1. Investor eligibility criteria (retail, accredited, qualified, institutional)
2. Transfer restrictions (lockup periods, holding requirements, whitelist rules)
3. Investment limits (minimum/maximum per investor, total offering size)
4. Regulatory framework (Reg D, Reg S, Reg A+, MiFID II, etc.)
5. KYC/AML requirements
6. Jurisdictional restrictions
7. Tax treatment
8. Distribution/dividend rights
9. Any missing required disclosures
10. Potential compliance risks

Provide:
- Compliance score (0-100)
- List of findings with severity (error, warning, info)
- Specific document references
- Smart contract configuration suggestions
- Legal review summary

Be thorough but concise. Flag any ambiguities or contradictions.`

    const userPrompt = `Token Configuration:
Name: ${tokenConfig.name || 'Not set'}
Asset Class: ${tokenConfig.assetClass || 'Not set'}
Jurisdictions: ${tokenConfig.jurisdictions?.join(', ') || 'Not set'}
Investor Types: ${tokenConfig.investorTypes?.join(', ') || 'Not set'}

Documents to analyze:
${documents.map(d => `- ${d.name} (${d.category})`).join('\n')}

Document Content:
${documentText}

Please provide a comprehensive compliance analysis in JSON format with the following structure:
{
  "score": number (0-100),
  "status": "pass" | "warning" | "fail",
  "findings": [
    {
      "type": "error" | "warning" | "info",
      "title": "string",
      "description": "string",
      "documentRef": "string",
      "suggestion": "string"
    }
  ],
  "suggestedConfig": {
    "lockupPeriod": number (seconds),
    "minimumInvestment": number,
    "maxHolders": number,
    "investorTypes": ["accredited", "qualified", "institutional"],
    "transferRestrictions": [
      {
        "type": "string",
        "description": "string",
        "value": number
      }
    ]
  },
  "legalReview": "string (comprehensive summary)"
}`

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3, // Lower temperature for more consistent analysis
      max_tokens: 4000,
    })

    const responseText = completion.choices[0].message.content
    if (!responseText) {
      throw new Error('No response from AI')
    }

    const analysis = JSON.parse(responseText)

    // Transform findings to include IDs
    const findings: ComplianceFinding[] = analysis.findings.map((f: any, index: number) => ({
      id: `finding-${index + 1}`,
      type: f.type,
      title: f.title,
      description: f.description,
      documentRef: f.documentRef,
      suggestion: f.suggestion,
    }))

    return {
      status: analysis.status,
      score: analysis.score,
      findings,
      suggestedConfig: analysis.suggestedConfig,
      legalReview: analysis.legalReview,
      processedAt: new Date(),
    }
  } catch (error) {
    console.error('Document analysis error:', error)

    // Return fallback analysis
    return {
      status: 'warning',
      score: 50,
      findings: [
        {
          id: 'error-1',
          type: 'error',
          title: 'Analysis Failed',
          description: 'Unable to complete AI analysis. Please review documents manually.',
        },
      ],
      suggestedConfig: {},
      legalReview: 'Automated analysis unavailable. Manual legal review required.',
      processedAt: new Date(),
    }
  }
}

/**
 * Generate compliance report as markdown
 */
export function generateComplianceReport(analysis: ComplianceAnalysis): string {
  const { score, status, findings, legalReview, processedAt } = analysis

  let report = `# Compliance Analysis Report\n\n`
  report += `**Generated:** ${processedAt.toLocaleString()}\n\n`
  report += `**Score:** ${score}/100 (${status.toUpperCase()})\n\n`
  report += `---\n\n`

  report += `## Legal Review Summary\n\n${legalReview}\n\n`
  report += `---\n\n`

  report += `## Findings\n\n`
  findings.forEach((finding, index) => {
    const emoji = finding.type === 'error' ? '🚨' : finding.type === 'warning' ? '⚠️' : 'ℹ️'
    report += `### ${emoji} ${finding.title}\n\n`
    report += `**Type:** ${finding.type.toUpperCase()}\n\n`
    report += `${finding.description}\n\n`
    if (finding.documentRef) {
      report += `**Reference:** ${finding.documentRef}\n\n`
    }
    if (finding.suggestion) {
      report += `**Suggestion:** ${finding.suggestion}\n\n`
    }
    report += `---\n\n`
  })

  return report
}

/**
 * Validate document completeness
 */
export function validateDocumentCompleteness(
  documents: UploadedDocument[],
  requiredCategories: string[]
): { complete: boolean; missing: string[] } {
  const uploadedCategories = new Set(documents.map(d => d.category))
  const missing = requiredCategories.filter(cat => !uploadedCategories.has(cat))

  return {
    complete: missing.length === 0,
    missing,
  }
}
