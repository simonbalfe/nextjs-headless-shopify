#!/usr/bin/env node
// Thin wrapper around opennextjs-cloudflare that loads ../../.env and aliases
// DATABASE_URL into CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE,
// which wrangler requires whenever the project has a hyperdrive binding.
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { config as loadEnv } from 'dotenv'

const here = dirname(fileURLToPath(import.meta.url))
const monorepoRoot = resolve(here, '../../..')
const rootEnv = resolve(monorepoRoot, '.env')
if (existsSync(rootEnv)) loadEnv({ path: rootEnv })

if (
  !process.env.CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE &&
  process.env.DATABASE_URL
) {
  process.env.CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE = process.env.DATABASE_URL
}

const action = process.argv[2]
if (!['build', 'preview', 'deploy'].includes(action)) {
  console.error(`Usage: cf.mjs <build|preview|deploy>`)
  process.exit(1)
}

const bin = resolve(here, '../node_modules/.bin/opennextjs-cloudflare')

const build = spawnSync(bin, ['build'], { stdio: 'inherit' })
if (build.status !== 0) process.exit(build.status ?? 1)

if (action === 'preview' || action === 'deploy') {
  const run = spawnSync(bin, [action], { stdio: 'inherit' })
  process.exit(run.status ?? 1)
}
