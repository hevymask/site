import z from 'zod'

const projectConfigSchema = z.object({
  siteName: z.string(),
  description: z.string(),
  headline: z.string(),
  author: z.string(),
  deployURL: z.url(),

  twitterAccountId: z.string(),
  account: z.array(z.object({
    name: z.enum(['TikTok', 'GitHub', 'Twitter']),
    url: z.url()
  }))
})

type ProjectConfig = z.infer<typeof projectConfigSchema>
export function setProjectConfig(config: ProjectConfig) {
  return projectConfigSchema.parse(config)
}
