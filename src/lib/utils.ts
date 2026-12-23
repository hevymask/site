import { setProjectConfig } from '@/lib/projectConfig'

// Customize your options.
export const projectConfig = setProjectConfig({
  siteName: 'hevymask.dev',
  description: 'This is the website of a 3D artist named hevymask.',
  headline: 'Creative Developer',
  author: 'hevymask',
  deployURL: 'https://hevymask.dev',

  twitterAccountId: '@hevymask',
  account: [
    {
      name: 'TikTok',
      url: 'https://tiktok.com/@hevymask'
    },

    {
      name: 'Twitter',
      url: 'https://x.com/@hevymask'
    },

    {
      name: 'GitHub',
      url: 'https://github.com/hevymask'
    }
  ]
})

export const setBaseMetadata = ({ title, description }: {
  title: string;
  description: string;
}) => {
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  }
}

export { cn } from "cn"
