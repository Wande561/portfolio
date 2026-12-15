import { useState, type FormEvent } from "react"
import { AlertCircle, ArrowRight, CheckCircle, Mail, MapPin, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ApiError, sendContact, type Profile } from "@/lib/api"

type Status = "idle" | "sending" | "success" | "error"

const emptyForm = { name: "", email: "", subject: "", message: "" }

export function ContactSection({ profile }: { profile: Profile }) {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<Status>("idle")
  const [feedback, setFeedback] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const update = (field: keyof typeof emptyForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setFieldErrors((current) => {
      if (!(field in current)) return current
      const next = { ...current }
      delete next[field]
      return next
    })
    if (status === "success" || status === "error") {
      setStatus("idle")
      setFeedback(null)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === "sending") return

    setStatus("sending")
    setFeedback(null)
    setFieldErrors({})

    try {
      const result = await sendContact(form)
      setStatus("success")
      setFeedback(result.message)
      setForm(emptyForm)
    } catch (error) {
      if (error instanceof ApiError) {
        setStatus("error")
        setFeedback(error.message)
        if (error.fields) setFieldErrors(error.fields)
      } else {
        setStatus("error")
        setFeedback("Something went wrong. Please try again.")
      }
    }
  }

  return (
    <section id="contact" className="py-24 lg:py-32 px-4 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-6 h-[2px] bg-secondary" />
            <span className="text-sm font-medium text-secondary uppercase tracking-wider">Contact</span>
            <div className="w-6 h-[2px] bg-secondary" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            <span className="text-secondary">Let&apos;s Work</span> <span className="text-foreground">Together</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-5">
            <div className="p-6 rounded-3xl bg-cream/70 border border-white/60 shadow-[0_22px_45px_-42px_rgba(59,36,21,0.5)] hover:border-secondary/30 hover:shadow-float transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Phone</h3>
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, "")}`}
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-cream/70 border border-white/60 shadow-[0_22px_45px_-42px_rgba(59,36,21,0.5)] hover:border-secondary/30 hover:shadow-float transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Email</h3>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-muted-foreground hover:text-secondary transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-cream/70 border border-white/60 shadow-[0_22px_45px_-42px_rgba(59,36,21,0.5)] hover:border-secondary/30 hover:shadow-float transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-1">Location</h3>
                  <p className="text-muted-foreground">{profile.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} noValidate className="p-8 rounded-[2rem] bg-cream/80 border border-white/60 shadow-soft space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="bg-cream/80 border-border/80 focus:border-secondary rounded-xl h-12"
                  />
                  {fieldErrors.name && <p className="mt-1.5 text-xs text-destructive">{fieldErrors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="bg-cream/80 border-border/80 focus:border-secondary rounded-xl h-12"
                  />
                  {fieldErrors.email && <p className="mt-1.5 text-xs text-destructive">{fieldErrors.email}</p>}
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Project Discussion"
                  required
                  value={form.subject}
                  onChange={(event) => update("subject", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.subject)}
                  className="bg-cream/80 border-border/80 focus:border-secondary rounded-xl h-12"
                />
                {fieldErrors.subject && <p className="mt-1.5 text-xs text-destructive">{fieldErrors.subject}</p>}
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                  Your Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="bg-cream/80 border-border/80 focus:border-secondary resize-none rounded-xl"
                />
                {fieldErrors.message && <p className="mt-1.5 text-xs text-destructive">{fieldErrors.message}</p>}
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2 rounded-xl px-4 py-3 text-sm ${
                    status === "success"
                      ? "bg-primary/5 text-primary border border-primary/20"
                      : "bg-destructive/10 text-destructive border border-destructive/20"
                  }`}
                >
                  {status === "success" ? (
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full pl-8 pr-6 py-6 font-semibold gap-2 shadow-float"
                disabled={status === "sending"}
              >
                {status === "success" ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Message Sent!
                  </>
                ) : status === "sending" ? (
                  <>Sending...</>
                ) : (
                  <>
                    Send Message
                    <span className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center ml-1">
                      <ArrowRight size={16} className="text-secondary-foreground" />
                    </span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
