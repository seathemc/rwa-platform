'use client'

import { ConnectButton } from 'thirdweb/react'
import { client } from '@/lib/thirdweb'
import { lightTheme, darkTheme } from 'thirdweb/react'
import { useTheme } from 'next-themes'

export function WalletConnect() {
  const { theme } = useTheme()

  const customDarkTheme = darkTheme({
    colors: {
      primaryButtonBg: 'hsl(217.2 91.2% 59.8%)',
      primaryButtonText: '#ffffff',
      modalBg: 'hsl(224 71% 4%)',
      borderColor: 'hsl(215 20.2% 65.1% / 0.2)',
      secondaryButtonBg: 'hsl(215 27.9% 16.9%)',
      secondaryButtonText: 'hsl(210 40% 98%)',
      accentText: 'hsl(217.2 91.2% 59.8%)',
      connectedButtonBg: 'hsl(215 27.9% 16.9%)',
      connectedButtonBgHover: 'hsl(217.2 32.6% 17.5%)',
    },
  })

  const customLightTheme = lightTheme({
    colors: {
      primaryButtonBg: 'hsl(221.2 83.2% 53.3%)',
      primaryButtonText: '#ffffff',
      modalBg: '#ffffff',
      borderColor: 'hsl(214.3 31.8% 91.4%)',
      secondaryButtonBg: 'hsl(210 40% 96.1%)',
      secondaryButtonText: 'hsl(222.2 47.4% 11.2%)',
      accentText: 'hsl(221.2 83.2% 53.3%)',
      connectedButtonBg: 'hsl(210 40% 96.1%)',
      connectedButtonBgHover: 'hsl(214.3 31.8% 91.4%)',
    },
  })

  return (
    <ConnectButton
      client={client}
      theme={theme === 'dark' ? customDarkTheme : customLightTheme}
      connectButton={{
        label: 'Connect Wallet',
        style: {
          fontSize: '14px',
          height: '40px',
          minWidth: '140px',
        },
      }}
      connectModal={{
        size: 'compact',
        title: 'Connect to Current',
        showThirdwebBranding: false,
      }}
    />
  )
}
