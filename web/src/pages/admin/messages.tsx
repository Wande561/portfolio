import { useEffect, useMemo, useState } from "react"
import { Check, ChevronDown, ChevronUp, Mail, MailOpen, Reply, Trash2 } from "lucide-react"

import { EmptyState, ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui"
import { adminApi, type ContactMessage } from "@/lib/admin-api"

type Filter = "all" | "unread" | "read"

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-ZA", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value))
}

export function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<Filter>("all")
  const [expanded, setExpanded] = useState<number | null>(null)
  const [busyId, setBusyId] = useState<number | null>(null)

  useEffect(() => {
    let cancelled = false
    adminApi
      .messages()
      .then((inbox) => {
        if (!cancelled) setMessages(inbox)
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load messages.")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const unread = messages.filter((message) => !message.readAt).length

  const visible = useMemo(() => {
    if (filter === "unread") return messages.filter((message) => !message.readAt)
    if (filter === "read") return messages.filter((message) => message.readAt)
    return messages
  }, [filter, messages])

  const toggleRead = async (message: ContactMessage) => {
    setBusyId(message.id)
    setError(null)
    try {
      const updated = await adminApi.setMessageRead(message.id, !message.readAt)
      setMessages((current) => current.map((entry) => (entry.id === message.id ? updated : entry)))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the message.")
    } finally {
      setBusyId(null)
    }
  }

  const remove = async (message: ContactMessage) => {
    if (!window.confirm(`Delete the message from ${message.name}?`)) return
    setBusyId(message.id)
    setError(null)
    try {
      await adminApi.deleteMessage(message.id)
      setMessages((current) => current.filter((entry) => entry.id !== message.id))
      if (expanded === message.id) setExpanded(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete the message.")
    } finally {
      setBusyId(null)
    }
  }

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: messages.length },
    { key: "unread", label: "Unread", count: unread },
    { key: "read", label: "Read", count: messages.length - unread },
  ]

  return (
    <div>
      <PageHeader
        title="Messages"
        description={
          unread > 0 ? `${unread} unread message${unread === 1 ? "" : "s"}.` : "You are all caught up."
        }
      />

      {error && (
        <div className="mb-5">
          <ErrorBanner message={error} />
        </div>
      )}

      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
              filter === tab.key
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner label="Loading messages…" />
      ) : visible.length === 0 ? (
        <EmptyState
          title={filter === "unread" ? "No unread messages" : "No messages yet"}
          description={
            filter === "unread"
              ? "Everything in the inbox has been read."
              : "Contact form submissions will land here."
          }
        />
      ) : (
        <div className="space-y-3">
          {visible.map((message) => {
            const isOpen = expanded === message.id
            return (
              <div
                key={message.id}
                className={`overflow-hidden rounded-2xl border bg-card transition-colors ${
                  message.readAt ? "border-border" : "border-secondary/40"
                }`}
              >
                <div className="flex items-start gap-3 p-5">
                  <span
                    className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                      message.readAt ? "bg-muted text-muted-foreground" : "bg-secondary/15 text-secondary"
                    }`}
                  >
                    {message.readAt ? <MailOpen className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                  </span>

                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : message.id)}
                    className="min-w-0 flex-1 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <p className={`truncate ${message.readAt ? "font-medium" : "font-bold"} text-foreground`}>
                        {message.subject}
                      </p>
                      <span className="text-xs text-muted-foreground">{formatDate(message.createdAt)}</span>
                    </div>
                    <p className="truncate text-sm text-muted-foreground">
                      {message.name} · {message.email}
                    </p>
                    {!isOpen && <p className="mt-1 truncate text-sm text-muted-foreground/80">{message.message}</p>}
                  </button>

                  <span className="mt-1 shrink-0 text-muted-foreground">
                    {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                  </span>
                </div>

                {isOpen && (
                  <div className="border-t border-border bg-muted/10 px-5 py-4">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{message.message}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <a
                        href={`mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.subject}`)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground hover:bg-secondary/90"
                      >
                        <Reply className="h-4 w-4" />
                        Reply by email
                      </a>
                      <button
                        type="button"
                        onClick={() => void toggleRead(message)}
                        disabled={busyId === message.id}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-60"
                      >
                        <Check className="h-4 w-4" />
                        Mark as {message.readAt ? "unread" : "read"}
                      </button>
                      <button
                        type="button"
                        onClick={() => void remove(message)}
                        disabled={busyId === message.id}
                        className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold text-destructive hover:bg-destructive/10 disabled:opacity-60"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
