# RWA Platform 🚀

> **Thirdweb-inspired platform for deploying ERC-3643 compliant Real-World Asset (RWA) tokens with AI-powered compliance analysis and institutional-grade infrastructure.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![Solidity](https://img.shields.io/badge/Solidity-0.8.20-orange)](https://soliditylang.org/)

---

## 🌟 Overview

RWA Platform is a **production-ready, no-code/low-code solution** for tokenizing real-world assets with full regulatory compliance. Inspired by Thirdweb's elegant UX and Plume/Ondo Finance's aesthetic, this platform combines:

- **ERC-3643 Compliance**: Industry-standard protocol for security tokens
- **AI Document Analysis**: GPT-4 powered extraction of compliance requirements
- **Institutional Infrastructure**: Fireblocks custody, RWA.xyz registry integration
- **Beautiful UX**: Glassmorphic design with Plume-inspired gradients
- **Multi-Chain Support**: Ethereum, Polygon, Base, Avalanche, and more

---

## ✨ Features

### 🎨 **Design & UX**
- **Plume + Ondo inspired** dark theme with glassmorphism
- Smooth animations with Framer Motion
- Responsive design for all devices
- Accessible components built on Radix UI

### 🔐 **Compliance & Security**
- **ERC-3643** token standard implementation
- Built-in identity registry with KYC/AML support
- Modular compliance rules (lockups, accreditation, jurisdictions)
- AI-powered document analysis for regulatory extraction
- Support for Reg D, Reg S, MiFID II, and more

### 🏗️ **Infrastructure**
- **Fireblocks** integration for institutional custody
- **RWA.xyz** universal asset registry
- **Thirdweb** SDK for seamless Web3 interactions
- Upgradeable contracts with OpenZeppelin
- Multi-signature admin controls

### 🤖 **AI-Powered**
- GPT-4 analysis of offering documents
- Automatic extraction of transfer restrictions
- Compliance risk scoring
- Smart contract parameter suggestions
- Legal review summaries

### 🌐 **Multi-Chain**
- Ethereum mainnet & Sepolia
- Polygon & Mumbai testnet
- Base & Base Sepolia
- Avalanche C-Chain
- Plume Network support

---

## 🏛️ Architecture

```
rwa-platform/
├── apps/
│   └── web/                    # Next.js 14 frontend
│       ├── app/                # App router pages
│       │   ├── deploy/         # Deployment wizard
│       │   └── page.tsx        # Landing page
│       ├── components/
│       │   ├── ui/             # Reusable UI components
│       │   └── wizard/         # Wizard steps
│       └── lib/
│           ├── services/       # API integrations
│           │   ├── document-analysis.ts
│           │   ├── fireblocks.ts
│           │   └── rwa-xyz.ts
│           ├── stores/         # Zustand state
│           └── types/          # TypeScript types
│
├── packages/
│   └── contracts/              # Solidity smart contracts
│       ├── ERC3643Token.sol    # Main token contract
│       ├── IdentityRegistry.sol # KYC/identity management
│       └── Compliance.sol      # Compliance rules module
│
└── services/                   # Backend services (optional)
```

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and **pnpm** 8+
- **OpenAI API Key** (for document analysis)
- **Fireblocks credentials** (optional, for institutional deployment)
- **RWA.xyz API Key** (optional, for registry integration)

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/rwa-platform.git
cd rwa-platform

# Install dependencies
pnpm install

# Set up environment variables
cp apps/web/.env.example apps/web/.env.local
```

### Environment Variables

Create `apps/web/.env.local`:

```env
# OpenAI for document analysis
OPENAI_API_KEY=sk-...

# Fireblocks (optional)
FIREBLOCKS_API_KEY=...
FIREBLOCKS_PRIVATE_KEY=...

# RWA.xyz (optional)
RWA_XYZ_API_KEY=...

# Blockchain RPCs
SEPOLIA_RPC_URL=https://...
POLYGON_RPC_URL=https://...
BASE_RPC_URL=https://...

# Etherscan API keys for verification
ETHERSCAN_API_KEY=...
POLYGONSCAN_API_KEY=...
BASESCAN_API_KEY=...

# Private key for deployment (testnet only!)
PRIVATE_KEY=0x...
```

### Development

```bash
# Start Next.js dev server
pnpm dev

# Open http://localhost:3000
```

### Smart Contracts

```bash
# Compile contracts
cd packages/contracts
pnpm compile

# Run tests
pnpm test

# Deploy to testnet
pnpm deploy --network sepolia
```

---

## 📖 Usage Guide

### 1️⃣ Choose Asset Type

Select from pre-configured templates:
- **Real Estate** - Commercial/residential property
- **Private Credit** - Debt instruments
- **Treasury Bills** - Government securities
- **Carbon Credits** - Verified offsets
- **Custom** - Build from scratch

### 2️⃣ Configure Token

Set your token parameters:
- Name, symbol, total supply
- Price per token, minimum investment
- Allowed jurisdictions
- Eligible investor types
- Currency (USD, EUR, GBP, CHF)

### 3️⃣ Upload Documents

Upload your legal documents:
- Offering Memorandum
- Subscription Agreement
- KYC/AML Policy
- Transfer Restrictions
- Regulatory Approvals

**AI will automatically:**
- Extract compliance requirements
- Identify transfer restrictions
- Score compliance readiness
- Suggest smart contract parameters

### 4️⃣ Set Up KYC

Configure identity verification:
- Choose KYC provider (Sumsub, Persona, Chainalysis)
- Set required verification levels
- Define country restrictions
- Configure investment limits

### 5️⃣ Deploy

Choose deployment method:
- **Direct** - MetaMask or WalletConnect
- **Fireblocks** - Institutional custody
- **Multi-sig** - Gnosis Safe or similar
- **RWA.xyz** - Integrated deployment + registry

---

## 🎨 Design System

### Color Palette

```css
/* Plume-inspired purples */
--primary-500: #8B5CF6;
--primary-700: #6D28D9;

/* Electric blues */
--accent-500: #06B6D4;
--electric-500: #3B82F6;

/* Ondo-inspired dark backgrounds */
--dark-primary: #0A0A0F;
--dark-secondary: #151521;
--dark-tertiary: #1E1E2E;
```

### Components

- **GlassCard**: Glassmorphic container with backdrop blur
- **DeploymentButton**: Animated button with loading states
- **ComplianceScore**: Circular progress with findings list
- **Input**: Styled form input with validation
- **Button**: Multi-variant button component

---

## 🔒 Smart Contracts

### ERC3643Token.sol

Main token contract with:
- ✅ ERC-20 compatible interface
- ✅ Identity verification on transfers
- ✅ Compliance module integration
- ✅ Pausable transfers
- ✅ Force transfer (regulatory)
- ✅ Address freezing
- ✅ Upgradeable via UUPS
- ✅ Role-based access control

### IdentityRegistry.sol

Manages investor identities:
- ✅ On-chain identity verification
- ✅ Country-based restrictions
- ✅ KYC level tracking (1-3)
- ✅ Accredited investor flags
- ✅ Agent-based verification

### Compliance.sol

Modular compliance rules:
- ✅ Max holder limits
- ✅ Lockup periods
- ✅ Minimum holding periods
- ✅ Accreditation requirements
- ✅ Per-investor investment caps
- ✅ Transfer history tracking

---

## 🔗 Integrations

### OpenAI GPT-4

Document analysis extracts:
- Investor eligibility criteria
- Transfer restrictions
- Regulatory framework
- Jurisdiction rules
- Missing disclosures

### Fireblocks

Institutional custody features:
- MPC wallet creation
- Transaction signing
- Multi-sig approvals
- Gas estimation
- Network support

### RWA.xyz

Universal RWA registry:
- Token registration
- Price oracle integration
- Analytics dashboard
- Verification badges
- Data source linking

### Thirdweb

Web3 infrastructure:
- Wallet connection
- Contract deployment
- Transaction management
- IPFS storage

---

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Smart contract tests
cd packages/contracts
pnpm test

# Frontend tests (if added)
cd apps/web
pnpm test
```

---

## 🚢 Deployment

### Frontend (Vercel)

```bash
# Deploy to Vercel
vercel

# Or use GitHub integration
# Push to main branch → auto-deploy
```

### Smart Contracts

```bash
cd packages/contracts

# Deploy to testnet
npx hardhat run scripts/deploy.ts --network sepolia

# Verify on Etherscan
npx hardhat verify --network sepolia CONTRACT_ADDRESS
```

---

## 📊 Roadmap

### Phase 1: Core Platform ✅
- [x] ERC-3643 contracts
- [x] Token configuration wizard
- [x] AI document analysis
- [x] Fireblocks integration
- [x] RWA.xyz integration

### Phase 2: Enhanced Features (Q2 2025)
- [ ] ERC-7943 multi-chain layer
- [ ] Investor portal with secondary trading
- [ ] Advanced analytics dashboard
- [ ] API for programmatic access
- [ ] White-label solution

### Phase 3: Enterprise (Q3 2025)
- [ ] Custom compliance modules
- [ ] Automated legal doc generation
- [ ] Institutional-grade SLA
- [ ] Dedicated support
- [ ] On-premise deployment option

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

---

## 📄 License

This project is licensed under the MIT License - see [LICENSE](./LICENSE) file for details.

---

## ⚠️ Disclaimer

**This software is provided for educational and development purposes. It does not constitute legal, financial, or investment advice. Always consult with qualified legal counsel and comply with all applicable securities laws before deploying security tokens. The creators and maintainers of this software are not responsible for any legal, financial, or regulatory consequences of its use.**

---

## 🙏 Acknowledgments

- **Thirdweb** - Inspiration for UX and developer experience
- **Plume Network** - Design aesthetic and RWA focus
- **Ondo Finance** - Beautiful dark mode design patterns
- **Tokeny** - ERC-3643 standard creators
- **OpenZeppelin** - Secure smart contract libraries

---

## 📞 Support

- **Documentation**: [docs.rwaplatform.com](https://docs.rwaplatform.com)
- **Discord**: [Join our community](https://discord.gg/rwaplatform)
- **Twitter**: [@rwaplatform](https://twitter.com/rwaplatform)
- **Email**: support@rwaplatform.com

---

**Built with ❤️ for the future of compliant tokenization**
