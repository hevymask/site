import { projectConfig } from '@/lib/utils'
import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function(): MetadataRoute.Sitemap {
  const url = projectConfig.deployURL

  return [
    {
      url,
      lastModified: new Date()
    }
  ]
}
