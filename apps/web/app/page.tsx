'use client'

import Link from 'next/link'
import { ArrowRight, Building2, Link as LinkIcon, LineChart, Shield, Zap, Rocket } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <LinkIcon className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">Current</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/orchestrate"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
            >
              Portfolio
            </Link>
            <Link
              href="/deploy"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
            >
              Deploy
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-24 lg:py-32">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 text-center">
          <div className="inline-flex items-center rounded-lg bg-muted px-3 py-1 text-sm font-medium">
            The orchestration layer for tokenized assets
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Own, View, and Manage
            <br />
            <span className="text-primary">Every Real-World Token</span>
          </h1>
          <p className="max-w-[42rem] text-lg leading-7 text-muted-foreground">
            Connect smart contracts, custodians, and marketplaces into a unified dashboard. Just like Zerion for RWAs.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/orchestrate"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8"
            >
              View Portfolio
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/deploy"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8"
            >
              Deploy Token
              <Rocket className="ml-2 h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8"
            >
              Platform Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container py-24">
        <div className="mx-auto text-center max-w-3xl mb-16">
          <h2 className="text-3xl font-bold tracking-tight">
            One dashboard for every RWA
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Track tokens across custodians, view real-time compliance, and orchestrate transfers — all in one place
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg border bg-card p-6 hover:bg-accent/50 transition-colors"
            >
              <div className="mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Platform Integrations */}
      <section className="container py-24">
        <div className="mx-auto text-center max-w-3xl mb-16">
          <h2 className="text-3xl font-bold tracking-tight">
            Integrated with leading platforms
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Connect your existing tokens from Carta, Securitize, and more
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
          {platforms.map((platform) => (
            <div
              key={platform}
              className="flex items-center justify-center rounded-lg border bg-card p-6 hover:bg-accent transition-colors"
            >
              <span className="font-medium text-sm">{platform}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24">
        <div className="mx-auto max-w-3xl rounded-lg border bg-card p-12 text-center">
          <h2 className="text-3xl font-bold">
            Ready to unify your RWAs?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Connect your tokens and start managing everything from one dashboard
          </p>
          <Link href="/dashboard" className="inline-block mt-8">
            <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8">
              Open Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12">
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 Current. The orchestration layer for real-world assets.</p>
        </div>
      </footer>
    </div>
  )
}

const features = [
  {
    icon: Building2,
    title: 'Carta Integration',
    description: 'Sync cap table data directly with on-chain token holders',
  },
  {
    icon: Shield,
    title: 'Unified Compliance',
    description: 'Single dashboard for compliance across Securitize, Tokeny, and more',
  },
  {
    icon: LineChart,
    title: 'Price Oracles',
    description: 'Connect Chainlink oracles for real-time asset pricing',
  },
  {
    icon: LinkIcon,
    title: 'Cross-Platform Sync',
    description: 'Automatic synchronization across all connected platforms',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Instant notifications when holders, prices, or compliance change',
  },
  {
    icon: Shield,
    title: 'Audit Trail',
    description: 'Complete history of all cross-platform operations',
  },
]

const platforms = [
  'Carta',
  'Securitize',
  'Chainlink',
  'RWA.xyz',
  'Tokeny',
  'Polymath',
  'Fireblocks',
  'Centrifuge',
  'Backed',
  'Ondo',
  'Maple',
  'Goldfinch',
]
