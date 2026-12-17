import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://github.com/__TEMP_KEEP_scott20201225/marktext-pro-person-person__/sitemap.xml'
  }
}
