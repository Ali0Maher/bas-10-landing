import { join, dirname } from 'path'
import '@bas10/env/dist/env.mjs'
import { configureRuntimeEnv } from 'next-runtime-env/build/configure.js'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)

const __dirname = dirname(__filename)

configureRuntimeEnv()

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    output: 'standalone',
    transpilePackages: [
        '@typebot.io/env',
    ],
    i18n: {
        defaultLocale: 'ar',
        locales: ['ar'],
    },
    experimental: {
        outputFileTracingRoot: join(__dirname, '../../'),
        serverComponentsExternalPackages: ['isolated-vm'],
    },
    webpack: (config, { isServer }) => {
        if (isServer) return config

        config.resolve.alias['minio'] = false
        config.resolve.alias['qrcode'] = false
        config.resolve.alias['isolated-vm'] = false
        return config
    },
    headers: async () => {
        return [
            {
                source: "/.well-known/apple-app-site-association",
                headers: [
                    {
                        key: 'Content-Type',
                        value: 'application/json'
                    }
                ]
            },
            {
                source: '/(.*)?',
                headers: [
                    {
                        key: 'X-Frame-Options',
                        value: 'SAMEORIGIN',
                    },
                ],
            },
        ]
    },
}

export default nextConfig
