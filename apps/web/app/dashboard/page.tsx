'use client'

import { CheckCircle2, Plus } from 'lucide-react'
import { Sidebar } from '@/components/sidebar'
import { ThemeToggle } from '@/components/theme-toggle'
import { WalletConnect } from '@/components/wallet-connect'
import { Web3Provider } from '@/components/providers/web3-provider'

export default function DashboardPage() {
  return (
    <Web3Provider>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
      <div className="flex-1 ml-64">
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex h-14 items-center justify-between px-6">
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </header>

        <div className="px-6 py-8">
          {/* Quick Stats */}
          <div className="grid gap-6 md:grid-cols-3 mb-12">
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">Connected Platforms</p>
              <div className="text-3xl font-bold">0</div>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">Tokens Synced</p>
              <div className="text-3xl font-bold">0</div>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">Compliance Checks</p>
              <div className="text-3xl font-bold">0</div>
            </div>
          </div>

          {/* Platform Integrations */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Platform Integrations</h2>
                <p className="text-sm text-muted-foreground mt-1">Connect and manage your platform integrations</p>
              </div>
              <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4">
                <Plus className="mr-2 h-4 w-4" />
                Connect Platform
              </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="rounded-lg border bg-card p-6 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="font-semibold text-base">{platform.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{platform.type}</p>
                    </div>
                    {platform.connected ? (
                      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium bg-green-500/10 text-green-500 border border-green-500/20">
                        <CheckCircle2 className="h-3 w-3" />
                        Connected
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium bg-muted text-muted-foreground">
                        Disconnected
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {platform.description}
                  </p>
                  <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border border-input bg-background hover:bg-accent h-9 px-4 w-full">
                    {platform.connected ? 'Configure' : 'Connect'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Getting Started */}
          <div className="mt-12 rounded-lg border bg-card p-8">
            <h3 className="text-xl font-bold mb-6">Getting Started</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                  1
                </div>
                <div>
                  <h4 className="font-semibold text-base mb-1">Connect your Carta account</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Sync your cap table data to begin orchestration
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold text-sm">
                  2
                </div>
                <div>
                  <h4 className="font-semibold text-base mb-1">Link existing tokens</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Connect tokens from Securitize, Tokeny, or other platforms
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground font-semibold text-sm">
                  3
                </div>
                <div>
                  <h4 className="font-semibold text-base mb-1">Set up automations</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Configure automatic syncing and compliance checks
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </Web3Provider>
  )
}

const platforms = [
  {
    name: 'Carta',
    type: 'Cap Table Management',
    description: 'Sync shareholder data from your Carta cap table',
    connected: false,
  },
  {
    name: 'Securitize',
    type: 'Token Issuance',
    description: 'Pull compliance data and holder information',
    connected: false,
  },
  {
    name: 'Chainlink',
    type: 'Oracle Network',
    description: 'Connect price feeds and external data sources',
    connected: false,
  },
  {
    name: 'RWA.xyz',
    type: 'Asset Registry',
    description: 'Register and track tokenized assets',
    connected: false,
  },
  {
    name: 'Fireblocks',
    type: 'Custody & Security',
    description: 'Secure institutional-grade asset custody',
    connected: false,
  },
  {
    name: 'Tokeny',
    type: 'Tokenization Platform',
    description: 'Manage ERC-3643 compliant security tokens',
    connected: false,
  },
]
