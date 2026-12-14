import { projectConfig } from '@/lib/utils'
import type { Metadata } from 'next'
import { RootProvider } from '@/components/provider/root'

export const metadata: Metadata = (() => {
  return {
    title: `${projectConfig.headline} - ${projectConfig.siteName}`
  }
})()

export default function() {
  return <RootProvider />
}
