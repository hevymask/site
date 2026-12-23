import { cn } from 'cn'
import { Oxanium } from 'next/font/google'
import { projectConfig } from '@/lib/utils'

import { ThemeProvider } from '@/components/provider/theme'
import type { Metadata } from 'next'
import '@/index.css'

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
  keywords: [projectConfig.siteName, 'profile', 'react'],

  creator: projectConfig.author,
  publisher: projectConfig.author,

  // Probable use
  pagination: {},
  appLinks: {},

  openGraph: {
    title: projectConfig.siteName,
    description: projectConfig.headline,
    username: projectConfig.author,
    siteName: projectConfig.siteName,
    type: 'profile',
    locale: "en_US",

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
      className={cn('h-full antialiased', oxaniumFont.variable)}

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
