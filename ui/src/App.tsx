import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"

type HealthStatus = "loading" | "ok" | "error"

export default function App() {
  const [status, setStatus] = useState<HealthStatus>("loading")

  useEffect(() => {
    fetch("/api/health/")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Health check failed: ${response.status}`)
        }
        return response.json() as Promise<{ status: string }>
      })
      .then((data) => setStatus(data.status === "ok" ? "ok" : "error"))
      .catch(() => setStatus("error"))
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
      <section className="w-full max-w-lg space-y-6 rounded-xl border bg-card p-8 shadow-sm">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">Full-stack starter</p>
          <h1 className="text-3xl font-semibold tracking-tight">Ready to build</h1>
          <p className="text-muted-foreground">
            React, TypeScript, Tailwind CSS, and shadcn/ui connected to Django.
          </p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-sm" role="status">
            API: {status === "loading" ? "checking…" : status}
          </span>
          <Button onClick={() => window.location.reload()}>Refresh</Button>
        </div>
      </section>
    </main>
  )
}
