import { projectConfig } from '@/lib/utils'
import { RootProvider } from '@/components/provider/root'
import type { Metadata } from 'next'

export const metadata: Metadata = (() => {
  return { title: `${projectConfig.headline} - ${projectConfig.siteName}` }
})()

export default function() {
  return <RootProvider />
}
