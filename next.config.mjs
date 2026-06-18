import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Your Next.js config here
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },

  images:{
    domains:[
      'localhost',
      'images.unsplash.com',
      'shakul-shots.vercel.app',
      'www.shakulshots.com',
      'shakulshots.com',
      'shakulshots.vercel.app',
      'www.shakulshots.vercel.app',
    ]
  }
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
