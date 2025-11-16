# 🚀 Quick Start Guide

Get your RWA Platform running in **5 minutes**.

## Prerequisites

- Node.js 18+
- pnpm 8+
- OpenAI API Key

## Setup

```bash
# 1. Navigate to project
cd rwa-platform

# 2. Install dependencies
pnpm install

# 3. Set up environment
cp apps/web/.env.example apps/web/.env.local

# 4. Add your OpenAI API key to .env.local
# OPENAI_API_KEY=sk-...

# 5. Start dev server
pnpm dev

# 6. Open http://localhost:3000
```

## First Token Deployment

1. **Visit** http://localhost:3000
2. **Click** "Deploy Your Token"
3. **Choose** "Real Estate" template
4. **Configure** token details:
   - Name: "Test Property Fund"
   - Symbol: "TPF"
   - Supply: 1000000
   - Price: $100
5. **Upload** a sample offering document (PDF)
6. **Click** "Analyze with AI"
7. **Review** compliance score and findings
8. **Continue** through remaining steps

## Test on Testnet

```bash
# 1. Get testnet ETH from faucet
# Sepolia: https://sepoliafaucet.com

# 2. Add testnet RPC to .env.local
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/YOUR-KEY

# 3. Add deployment private key (testnet only!)
PRIVATE_KEY=0x...

# 4. Deploy contracts
cd packages/contracts
pnpm compile
pnpm deploy --network sepolia

# 5. Connect your wallet in the UI and deploy
```

## Project Structure

```
rwa-platform/
├── apps/web/           # Frontend Next.js app
│   ├── app/           # Pages (landing, deploy)
│   ├── components/    # UI components
│   └── lib/           # Utils, types, services
│
└── packages/contracts/ # Smart contracts
    ├── ERC3643Token.sol
    ├── IdentityRegistry.sol
    └── Compliance.sol
```

## Key Features to Try

### 🎨 Design System
- Glassmorphic cards with backdrop blur
- Animated buttons and transitions
- Dark mode with Plume-inspired gradients

### 🤖 AI Analysis
- Upload legal documents
- Get automated compliance extraction
- Review smart contract suggestions

### 🔐 Smart Contracts
- ERC-3643 compliant tokens
- Identity registry with KYC
- Modular compliance rules

## Common Issues

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
pnpm dev -- -p 3001
```

### OpenAI API errors
- Check your API key is valid
- Ensure you have credits
- Try gpt-3.5-turbo if gpt-4 unavailable

### Contract compilation errors
```bash
cd packages/contracts
rm -rf cache artifacts
pnpm compile
```

## Next Steps

- **Read** the full [README.md](./README.md)
- **Deploy** to testnet
- **Customize** templates for your asset class
- **Integrate** Fireblocks for production
- **Register** with RWA.xyz

## Need Help?

- Check the [README.md](./README.md)
- Review the code comments
- Open an issue on GitHub

---

**Happy tokenizing! 🎉**
