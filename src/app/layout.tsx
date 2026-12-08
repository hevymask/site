import { cn } from 'cn'
import { projectConfig } from '@/lib/utils'
import { Oxanium } from 'next/font/google'

import type { Metadata } from 'next'
import '@/index.css'
import { ThemeProvider } from '@/components/provider/theme'

const oxaniumFont = Oxanium({
  subsets:['latin'],
  variable:'--font-sans'
})

export const metadata: Metadata = {
  applicationName: projectConfig.siteName,
  title: {
    default: projectConfig.siteName,
    template: `%s - ${projectConfig.siteName}`,
  },

  description: projectConfig.description,
  creator: projectConfig.author,
  publisher: projectConfig.author,
  keywords: [projectConfig.siteName, 'portfolio', 'react'],

  // Probable use
  pagination: {},
  appLinks: {},

  openGraph: {
    title: projectConfig.siteName,
    description: projectConfig.headline,
    siteName: projectConfig.siteName,
    username: projectConfig.author,
    locale: "en_US",
    type: 'profile',

    // 24 hours
    ttl: 86400,
  },

  twitter: {
    title: projectConfig.siteName,
    description: projectConfig.headline,
    creator: projectConfig.twitterAccountId,
    site: projectConfig.twitterAccountId,
    card: 'summary',
  }
}

export default function App({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      className={cn('h-full antialiased font-sans', oxaniumFont.variable)}

      // Because of `ThemeProvider`
      suppressHydrationWarning
    >
      <body className='min-h-full flex flex-col'>
        <ThemeProvider />
        {children}
      </body>
    </html>
  )
}
