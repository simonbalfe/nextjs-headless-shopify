import { config } from 'dotenv'
import { defineConfig } from 'drizzle-kit'

config({ path: '../../.env' })

export default defineConfig({
  schema: './src/schema.ts',
  out: 'drizzle',
  dialect: 'postgresql',
  schemaFilter: ['nextjs_dashboard_boilerplate'],
  dbCredentials: {
    url: process.env.DATABASE_URL ?? '',
  },
})
