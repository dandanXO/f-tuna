/** @type {import('next').NextConfig} */
import { withSentryConfig } from '@sentry/nextjs'
const nextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.svg$/,
      use: ['@svgr/webpack'],
    }) // 针对 SVG 的处理规则
    config.output.hashSalt = "abhash"
    return config
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        /* 测试,预发布,生产 aws domian */
        hostname: new URL(process.env.NEXT_PUBLIC_AWS_BASE_URL).hostname,
      },
      {
        protocol: 'https',
        hostname: 's.ab7733.com',
      },
      {
        protocol: 'https',
        hostname: 's.ab7711.com',
      },
      {
        protocol: 'https',
        hostname: 's.ab7722.com',
      },
      {
        protocol: 'https',
        hostname: 's.ab773.com',
      },
    ],
  },
  eslint: {
    // Warning: This allows production builds to successfully complete even if
    // your project has ESLint errors.
    ignoreDuringBuilds: true,
  },
  sassOptions: {
    includePaths: ['./src/styles'],
    prependData: `@import "variables.scss";`,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async rewrites() {
    return [
      {
        source: '/home',
        destination: '/',
      },
      {
        source: '/:code(vip\\d+)',
        destination: '/',
      },
    ]
  },
}

// Make sure adding Sentry options is the last code to run before exporting
export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,

  // An auth token is required for uploading source maps.
  authToken: process.env.SENTRY_AUTH_TOKEN,

  silent: process.env.NEXT_PUBLIC_ENV !== 'production', // Can be used to suppress logs

  widenClientFileUpload: process.env.NEXT_PUBLIC_ENV === 'production',
})
