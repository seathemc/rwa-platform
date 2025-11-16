'use client'

import { useState, useEffect } from 'react'
import { useActiveAccount } from 'thirdweb/react'
import { ArrowUpRight, ArrowDownLeft, RefreshCw, TrendingUp, Wallet, Send, Repeat, Lock, Eye, EyeOff, MoreHorizontal, ExternalLink, Copy, Check } from 'lucide-react'
import { Sidebar } from '@/components/sidebar'
import { WalletConnect } from '@/components/wallet-connect'
import { ThemeToggle } from '@/components/theme-toggle'
import { Web3Provider } from '@/components/providers/web3-provider'

interface Asset {
  id: string
  name: string
  symbol: string
  balance: string
  value: string
  change24h: number
  chain: string
  type: 'token' | 'equity' | 'real-estate' | 'bond'
  platform: string
  logo?: string
}

function OrchestratePageContent() {
  const account = useActiveAccount()
  const [assets, setAssets] = useState<Asset[]>([])
  const [totalValue, setTotalValue] = useState('0.00')
  const [loading, setLoading] = useState(true)
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null)
  const [hideBalances, setHideBalances] = useState(false)
  const [copiedAddress, setCopiedAddress] = useState(false)

  useEffect(() => {
    loadAssets()
  }, [account])

  async function loadAssets() {
    setLoading(true)
    try {
      const mockAssets: Asset[] = [
        {
          id: '1',
          name: 'Property Token A',
          symbol: 'PROP-A',
          balance: '1,000',
          value: '125,000.00',
          change24h: 2.5,
          chain: 'Ethereum',
          type: 'real-estate',
          platform: 'RWA.xyz',
        },
        {
          id: '2',
          name: 'Series A Equity',
          symbol: 'STARTUP-A',
          balance: '500',
          value: '50,000.00',
          change24h: -1.2,
          chain: 'Polygon',
          type: 'equity',
          platform: 'Carta',
        },
        {
          id: '3',
          name: 'Treasury Bond Token',
          symbol: 'TBOND',
          balance: '10,000',
          value: '10,250.00',
          change24h: 0.5,
          chain: 'Base',
          type: 'bond',
          platform: 'Securitize',
        },
        {
          id: '4',
          name: 'Commercial Property',
          symbol: 'CPROP',
          balance: '250',
          value: '87,500.00',
          change24h: 1.8,
          chain: 'Ethereum',
          type: 'real-estate',
          platform: 'Tokeny',
        },
      ]

      setAssets(mockAssets)
      const total = mockAssets.reduce(
        (sum, asset) => sum + parseFloat(asset.value.replace(/,/g, '')),
        0
      )
      setTotalValue(total.toLocaleString('en-US', { minimumFractionDigits: 2 }))
    } catch (error) {
      console.error('Error loading assets:', error)
    } finally {
      setLoading(false)
    }
  }

  function copyAddress() {
    if (account?.address) {
      navigator.clipboard.writeText(account.address)
      setCopiedAddress(true)
      setTimeout(() => setCopiedAddress(false), 2000)
    }
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
    <div className="flex-1 ml-64">
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
          <div className="flex h-14 items-center justify-between px-6">
            <h1 className="text-lg font-semibold">Portfolio</h1>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <WalletConnect />
            </div>
          </div>
        </header>

        <div className="px-6 py-8">
          {/* Wallet Header */}
          {account ? (
            <div className="mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Wallet className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-mono text-muted-foreground">
                      {account.address.slice(0, 6)}...{account.address.slice(-4)}
                    </span>
                    <button
                      onClick={copyAddress}
                      className="rounded p-1 hover:bg-accent transition-colors"
                    >
                      {copiedAddress ? (
                        <Check className="h-3.5 w-3.5 text-green-500" />
                      ) : (
                        <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </button>
                    <button className="rounded p-1 hover:bg-accent transition-colors">
                      <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setHideBalances(!hideBalances)}
                className="rounded-md p-2 hover:bg-accent transition-colors"
              >
                {hideBalances ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
            </div>
          ) : (
            <div className="mb-8 rounded-lg border border-dashed p-12 text-center">
              <Wallet className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm mx-auto">
                Connect your wallet to view and manage your RWA portfolio
              </p>
              <WalletConnect />
            </div>
          )}

          {/* Portfolio Value */}
          <div className="mb-12">
            <div className="text-sm font-medium text-muted-foreground mb-2">Net Worth</div>
            <div className="flex items-baseline gap-3 mb-2">
              <h2 className="text-4xl font-bold">
                {hideBalances ? '••••••' : `$${totalValue}`}
              </h2>
              <div className="flex items-center gap-1.5 text-green-600 text-base font-semibold">
                <TrendingUp className="h-4 w-4" />
                <span>+3.2%</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              +$8,450.00 (24h)
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-12 grid grid-cols-3 gap-3">
            <button className="rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <Send className="h-4 w-4" />
              Send
            </button>
            <button className="rounded-lg border px-4 py-3 text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2">
              <ArrowDownLeft className="h-4 w-4" />
              Receive
            </button>
            <button className="rounded-lg border px-4 py-3 text-sm font-medium hover:bg-accent transition-colors flex items-center justify-center gap-2">
              <Repeat className="h-4 w-4" />
              Swap
            </button>
          </div>

          {/* Assets List */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-bold">Assets</h3>
              <button
                onClick={loadAssets}
                className="rounded-md p-2 hover:bg-accent transition-colors"
              >
                <RefreshCw className="h-4 w-4 text-muted-foreground" />
              </button>
            </div>

            {loading ? (
              <div className="rounded-lg border bg-card p-12 text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent" />
                <p className="mt-4 text-sm text-muted-foreground">Loading assets...</p>
              </div>
            ) : assets.length === 0 ? (
              <div className="rounded-lg border bg-card p-12 text-center">
                <Wallet className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No assets found</h3>
                <p className="text-sm text-muted-foreground">
                  Connect your wallet to see your assets
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {assets.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => setSelectedAsset(asset)}
                    className="w-full rounded-lg border bg-card p-4 text-left hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <span className="text-sm font-semibold text-primary">
                            {asset.symbol.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-sm truncate">{asset.name}</span>
                            <span className="inline-flex items-center rounded px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary shrink-0">
                              {asset.platform}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <span className="truncate">{hideBalances ? '•••' : asset.balance} {asset.symbol}</span>
                            <span>•</span>
                            <span>{asset.chain}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-semibold text-sm mb-1">
                          {hideBalances ? '••••••' : `$${asset.value}`}
                        </div>
                        <div
                          className={`text-xs font-medium ${
                            asset.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                          }`}
                        >
                          {asset.change24h >= 0 ? '+' : ''}
                          {asset.change24h}%
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Asset Detail Modal */}
        {selectedAsset && (
          <div
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setSelectedAsset(null)}
          >
            <div
              className="w-full max-w-md rounded-xl border bg-card shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="border-b p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 ring-1 ring-primary/20">
                    <span className="text-xl font-bold text-primary">
                      {selectedAsset.symbol.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedAsset.name}</h3>
                    <p className="text-sm text-muted-foreground">{selectedAsset.symbol}</p>
                  </div>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold">${selectedAsset.value}</span>
                  <span
                    className={`text-sm font-medium ${
                      selectedAsset.change24h >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {selectedAsset.change24h >= 0 ? '+' : ''}
                    {selectedAsset.change24h}% (24h)
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Balance</span>
                    <span className="font-medium">
                      {selectedAsset.balance} {selectedAsset.symbol}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Network</span>
                    <span className="font-medium">{selectedAsset.chain}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform</span>
                    <span className="font-medium">{selectedAsset.platform}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium capitalize">{selectedAsset.type.replace('-', ' ')}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <button className="rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 flex items-center justify-center gap-1.5">
                    <Send className="h-3.5 w-3.5" />
                    Send
                  </button>
                  <button className="rounded-lg border px-4 py-3 text-sm font-medium hover:bg-accent flex items-center justify-center gap-1.5">
                    <Repeat className="h-3.5 w-3.5" />
                    Swap
                  </button>
                  <button className="rounded-lg border px-4 py-3 text-sm font-medium hover:bg-accent flex items-center justify-center gap-1.5">
                    <Lock className="h-3.5 w-3.5" />
                    Stake
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function OrchestratePage() {
  return (
    <Web3Provider>
      <OrchestratePageContent />
    </Web3Provider>
  )
}
