import { getCloudflareContext } from '@opennextjs/cloudflare'
import { type NodePgDatabase, drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'

type Db = NodePgDatabase<typeof schema>

interface HyperdriveBinding {
  connectionString: string
}

let cached: Db | undefined

function getConnectionString(): string {
  try {
    const env = getCloudflareContext()?.env as { HYPERDRIVE?: HyperdriveBinding } | undefined
    const cs = env?.HYPERDRIVE?.connectionString
    if (cs) return cs
  } catch {
    // Not inside a Worker request (drizzle-kit, plain node scripts).
  }

  const url = process.env.DATABASE_URL
  if (!url) {
    throw new Error('Set DATABASE_URL or bind HYPERDRIVE in wrangler.jsonc')
  }
  return url
}

export function getDb(): Db {
  if (!cached) {
    const pool = new Pool({ connectionString: getConnectionString(), max: 1 })
    cached = drizzle(pool, { schema })
  }
  return cached
}

export const db = new Proxy({} as Db, {
  get(_target, prop, receiver) {
    return Reflect.get(getDb() as object, prop, receiver)
  },
})
