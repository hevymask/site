import { projectConfig } from '@/lib/utils'
import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/'
    },

    sitemap: `${projectConfig.deployURL}/sitemap.xml`
  }
}
