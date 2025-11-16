import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Current - Own, View, and Manage Every Real-World Token',
  description: 'The orchestration layer for tokenized assets. Connect smart contracts, custodians, and marketplaces into a unified dashboard.',
  keywords: 'RWA, tokenization, ERC-3643, Carta, Securitize, Chainlink, compliance, orchestration, real-world assets, token management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
