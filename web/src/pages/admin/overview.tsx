import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  FolderKanban,
  Inbox,
  Sparkles,
  Wrench,
} from "lucide-react"

import { ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui"
import { adminApi, type AdminOverview, type ContactMessage } from "@/lib/admin-api"

const cards = [
  { key: "projects", label: "Projects", href: "/admin/projects", icon: FolderKanban },
  { key: "services", label: "Services", href: "/admin/services", icon: BriefcaseBusiness },
  { key: "tools", label: "Tools", href: "/admin/tools", icon: Wrench },
  { key: "skills", label: "Skills", href: "/admin/skills", icon: Sparkles },
  { key: "stats", label: "Stats", href: "/admin/stats", icon: BarChart3 },
  { key: "messages", label: "Messages", href: "/admin/messages", icon: Inbox },
] as const

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-ZA", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value))
}

export function AdminOverviewPage() {
  const [overview, setOverview] = useState<AdminOverview | null>(null)
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    Promise.all([adminApi.overview(), adminApi.messages()])
      .then(([stats, inbox]) => {
        if (cancelled) return
        setOverview(stats)
        setMessages(inbox.slice(0, 5))
      })
      .catch((err) => {
        if (cancelled) return
        setError(err instanceof Error ? err.message : "Could not load the overview.")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>
      <PageHeader title="Overview" description="A snapshot of your portfolio content and recent messages." />

      {error && (
        <div className="mb-6">
          <ErrorBanner message={error} />
        </div>
      )}

      {loading || !overview ? (
        <Spinner label="Loading overview…" />
      ) : (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {cards.map((card) => (
              <Link
                key={card.key}
                to={card.href}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:border-secondary/40 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <card.icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
                <p className="mt-4 text-3xl font-bold text-foreground">{overview[card.key]}</p>
                <p className="text-sm text-muted-foreground">{card.label}</p>
                {card.key === "messages" && overview.unreadMessages > 0 && (
                  <p className="mt-1 text-xs font-semibold text-secondary">{overview.unreadMessages} unread</p>
                )}
              </Link>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-foreground">Recent messages</h2>
                <p className="text-xs text-muted-foreground">The latest contact form submissions.</p>
              </div>
              <Link to="/admin/messages" className="text-sm font-semibold text-secondary hover:text-secondary/80">
                View all
              </Link>
            </div>

            {messages.length === 0 ? (
              <p className="px-6 py-10 text-center text-sm text-muted-foreground">No messages yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {messages.map((message) => (
                  <li key={message.id} className="flex items-start gap-3 px-6 py-4">
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${message.readAt ? "bg-border" : "bg-secondary"}`}
                      aria-label={message.readAt ? "Read" : "Unread"}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <p className="truncate font-semibold text-foreground">{message.subject}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(message.createdAt)}</p>
                      </div>
                      <p className="truncate text-sm text-muted-foreground">
                        {message.name} · {message.email}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
