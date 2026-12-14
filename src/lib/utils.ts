import { setProjectConfig } from '@/lib/projectConfig'

// Customize your options.
export const projectConfig = setProjectConfig({
  siteName: 'hevymask.dev',
  description: 'This is the profile site of a digital artist named heavymask.',
  headline: 'Just another digital artist',
  author: 'hevymask',
  deployURL: 'https://hevymask.dev',
  twitterAccountId: '@hevymask',

  account: [
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@hevymask'
    },

    {
      name: 'GitHub',
      url: 'https://github.com/hevymask'
    }
  ]
})

export const setBaseMetadata = (title: string, description: string): {
  title: string;
  description: string;
  openGraph: { title: string; description: string };
  twitter: { title: string; description: string }
} => {
  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { title, description },
  }
}

export { cn } from "cn"
