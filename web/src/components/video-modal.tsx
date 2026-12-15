import { useEffect } from "react"
import { createPortal } from "react-dom"
import { ExternalLink, X } from "lucide-react"

type VideoSource =
  | { kind: "iframe"; src: string }
  | { kind: "video"; src: string }
  | { kind: "external"; src: string }

/** Turn YouTube, Vimeo, Loom, or direct video URLs into something embeddable. */
export function resolveVideoSource(raw: string): VideoSource {
  const value = raw.trim()
  try {
    const parsed = new URL(value, window.location.origin)
    const host = parsed.hostname.replace(/^www\./, "")
    const path = parsed.pathname

    if (!["http:", "https:"].includes(parsed.protocol)) {
      return { kind: "external", src: value }
    }

    if (/\.(mp4|webm|ogg|ogv|mov)$/i.test(path)) {
      return { kind: "video", src: parsed.href }
    }

    if (host === "youtu.be") {
      const id = path.split("/").filter(Boolean)[0]
      if (id) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` }
    }

    if (host.endsWith("youtube.com") || host.endsWith("youtube-nocookie.com")) {
      const id = parsed.searchParams.get("v") ?? path.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]
      if (id) return { kind: "iframe", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` }
    }

    if (host.endsWith("vimeo.com")) {
      const id = path.split("/").filter(Boolean).pop()
      if (id && /^\d+$/.test(id)) return { kind: "iframe", src: `https://player.vimeo.com/video/${id}?autoplay=1` }
    }

    if (host.endsWith("loom.com")) {
      const id = path.split("/").filter(Boolean).pop()
      if (id) return { kind: "iframe", src: `https://www.loom.com/embed/${id}` }
    }

    return { kind: "external", src: parsed.href }
  } catch {
    return { kind: "external", src: value }
  }
}

export function VideoModal({
  open,
  title,
  url,
  onClose,
}: {
  open: boolean
  title: string
  url: string
  onClose: () => void
}) {
  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", onKeyDown)
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previous
    }
  }, [open, onClose])

  if (!open || !url) return null

  const source = resolveVideoSource(url)

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${title} walkthrough`}
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-espresso shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-caramel">Walkthrough</p>
            <h2 className="truncate text-lg font-bold text-cream">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-cream/70 transition-colors hover:bg-white/10 hover:text-cream"
            aria-label="Close video"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="aspect-video w-full bg-black">
          {source.kind === "iframe" ? (
            <iframe
              key={source.src}
              src={source.src}
              title={`${title} walkthrough`}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          ) : source.kind === "video" ? (
            <video key={source.src} src={source.src} controls autoPlay playsInline className="h-full w-full" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 text-center">
              <p className="text-sm text-cream/70">This walkthrough opens on another site.</p>
              <a
                href={source.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-caramel px-5 py-2.5 text-sm font-semibold text-espresso hover:bg-caramel/90"
              >
                Open walkthrough
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  )
}
