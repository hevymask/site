import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,

  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css'
      }
    }
  },

  // Disable `Agnets.md`
  agentRules: false,
  experimental: {
    agentUpgrade: false
  }
}

export default nextConfig
