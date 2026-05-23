import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { auth } from '@repo/auth'
import { headers } from 'next/headers'

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Welcome back, {session?.user.name}</h1>
        <p className="text-muted-foreground">Here's a quick look at your account.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Username</CardDescription>
            <CardTitle className="font-mono text-base">
              {(session?.user as { username?: string } | undefined)?.username ?? '—'}
            </CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Email</CardDescription>
            <CardTitle className="text-base">{session?.user.email}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Member since</CardDescription>
            <CardTitle className="text-base">
              {session?.user.createdAt
                ? new Date(session.user.createdAt).toLocaleDateString()
                : '—'}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Getting started</CardTitle>
          <CardDescription>Add your first feature here.</CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This dashboard ships with username + password auth, a Postgres schema, and Cloudflare
          Workers deploy via OpenNext. Build your app on top.
        </CardContent>
      </Card>
    </div>
  )
}
