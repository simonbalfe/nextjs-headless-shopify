import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare'
import { config as loadEnv } from 'dotenv'
import type { NextConfig } from 'next'

const here = dirname(fileURLToPath(import.meta.url))
const monorepoRoot = resolve(here, '../..')
const rootEnv = resolve(monorepoRoot, '.env')

if (existsSync(rootEnv)) {
  loadEnv({ path: rootEnv })
}

// Hyperdrive in wrangler.jsonc needs a local Postgres URL for dev/build.
// Reuse DATABASE_URL so the user only has to set one var.
if (
  process.env.DATABASE_URL &&
  !process.env.CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE
) {
  process.env.CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE = process.env.DATABASE_URL
}

initOpenNextCloudflareForDev()

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ['@repo/auth', '@repo/db'],
  serverExternalPackages: ['pg', 'pg-cloudflare'],
}

export default nextConfig
