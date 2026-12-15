import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  ExternalLink,
  FileText,
  Github,
  LayoutDashboard,
  MessageSquareText,
  Music,
  PiggyBank,
  Search,
  ShieldCheck,
  Star,
  UserCheck,
  Users,
  Wallet,
} from "lucide-react"
import { Link, useParams } from "react-router-dom"

import { useContent } from "@/hooks/use-content"
import type { Project } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"

function ProjectLinks({ project }: { project: Project }) {
  const liveUrl = project.liveUrl && project.liveUrl !== "#" ? project.liveUrl : null
  const repoUrl = project.githubUrl && project.githubUrl !== "#" ? project.githubUrl : null

  return (
    <div className="flex flex-wrap gap-3">
      {liveUrl ? (
        <Button asChild className="h-11 rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90">
          <a href={liveUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            Live demo
          </a>
        </Button>
      ) : (
        <Button type="button" disabled className="h-11 rounded-full bg-primary px-5 text-primary-foreground" title="Add a live URL in the project settings to enable this button.">
          <ExternalLink className="h-4 w-4" />
          Live demo
        </Button>
      )}

      {repoUrl ? (
        <Button asChild variant="outline" className="h-11 rounded-full border-primary/20 bg-cream/60 px-5 text-foreground hover:bg-primary hover:text-primary-foreground">
          <a href={repoUrl} target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" />
            View source code
          </a>
        </Button>
      ) : (
        <Button type="button" variant="outline" disabled className="h-11 rounded-full border-primary/20 bg-cream/60 px-5" title="Add a GitHub URL in the project settings to enable this button.">
          <Github className="h-4 w-4" />
          View source code
        </Button>
      )}
    </div>
  )
}

function CaseSection({
  eyebrow,
  children,
}: {
  eyebrow: string
  children: React.ReactNode
}) {
  return (
    <section className="mt-14 lg:mt-20">
      <div className="mb-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
      </div>
      {children}
    </section>
  )
}

function FeatureShot({
  src,
  alt,
  icon,
  title,
  children,
}: {
  src: string
  alt: string
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-white/60 bg-cream/80 shadow-sm">
      <div className="aspect-[16/10] overflow-hidden bg-[#101418]">
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover object-top" />
      </div>
      <div className="p-6 sm:p-7">
        <div className="mb-3 flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary/15 text-secondary">{icon}</span>
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
        </div>
        <div className="space-y-3 text-sm leading-7 text-muted-foreground">{children}</div>
      </div>
    </article>
  )
}

function ArchBox({
  title,
  lines,
  dark = false,
}: {
  title: string
  lines: string[]
  dark?: boolean
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        dark ? "border-primary bg-primary text-primary-foreground" : "border-secondary/20 bg-cream/85 text-foreground"
      }`}
    >
      <p className="mb-2 text-sm font-bold">{title}</p>
      <ul className={`space-y-1 text-xs leading-5 ${dark ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
        {lines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
    </div>
  )
}

function AtlasveldCaseStudy({ project }: { project: Project }) {
  const facts = [
    ["Role", "Full stack design and build"],
    ["Frontend", "React, TypeScript, Vite, Tailwind CSS"],
    ["API", "NestJS on Node 24"],
    ["Database", "PostgreSQL with Prisma"],
    ["Deployment", "Vercel, with a scheduled reminder worker"],
  ]
  const implementedExtras = [
    "Private message thread on every booking",
    "In app notifications for quotes, bookings, messages and reviews",
    "Both sides confirm completion before a job is marked complete",
    "Each person rates the other once per booking",
    "Providers record payment amount and method on completed bookings",
    "Identity and business verification with administrator review",
    "Admin centre for counts, complaints, suspensions and audit reasons",
    "Client and provider favourites",
    "Business insights for response and booking activity",
    "Password reset, Google sign in and role switching",
    "Legacy ICP import with dry run validation",
    "Complaints and support intake from inside the app",
  ]

  return (
    <>
      <CaseSection eyebrow="Project overview">
        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              Atlasveld connects people who need a local service with providers who publish what they do, what it costs
              and the work they have done. A client searches published listings, requests a quote, agrees terms with a
              provider, and then manages the appointment, messages and payment record against one shared booking.
            </p>
            <p>
              Unlike a directory that stops at a phone number, every step after discovery is structured: quotations are
              versioned, appointments are checked against a provider schedule, completion needs confirmation from both
              people, and trust signals such as verification badges and reviews sit next to the work itself.
            </p>
          </div>
          <div className="h-fit rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-7">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-secondary">At a glance</p>
            <dl className="space-y-3.5">
              {facts.map(([term, value]) => (
                <div key={term} className="border-b border-primary/10 pb-3.5 last:border-0 last:pb-0">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">{term}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <figure className="mt-8 overflow-hidden rounded-[1.75rem] border border-white/60 shadow-soft">
          <img
            src="/atlasveld/home-hero.jpg"
            alt="Atlasveld home page with the headline Feel at home. Beautifully. over a dark arched gallery"
            className="w-full"
          />
          <figcaption className="bg-cream/85 px-6 py-4 text-sm text-muted-foreground">
            The Atlasveld home page. A dark landing page with floating trade tools sets a craft focused tone before the
            visitor ever searches.
          </figcaption>
        </figure>
      </CaseSection>

      <CaseSection eyebrow="The problem">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            [
              "Discovery is word of mouth",
              "Finding a plumber, braider, cleaner or electrician usually means asking around. There is no searchable catalogue showing real photos, example prices and reviews in one place, so people only ever see whoever they already know.",
            ],
            [
              "Quotes live in chat threads",
              "Price, appointment time and terms get scattered across messages. When the job changes, nobody can tell which version of the quote was agreed, and a deposit paid by EFT is confirmed with nothing but a screenshot.",
            ],
            [
              "Trust is hard to judge",
              "A listing photo does not prove who someone is. Without identity checks, verified badges or two way reviews after a job, clients gamble on strangers and good providers get no credit for doing good work.",
            ],
            [
              "Bookings collide",
              "Without a shared schedule, two clients can be promised the same appointment. The provider finds out on the day, and the client who travelled loses trust in the platform as well as the provider.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm sm:p-8">
              <h3 className="mb-3 text-lg font-bold text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
          Marketplaces like this fail on trust and coordination, not on listings. So Atlasveld treats a quote, a booking,
          an availability slot and a payment record as four separate records with rules between them, instead of one
          long chat thread.
        </p>
      </CaseSection>

      <CaseSection eyebrow="The solution">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "1",
              "Discover and compare",
              "Search published listings by keyword, category and service area. Open the listing and the provider profile to see work photos, an example price range and reviews from past clients.",
            ],
            [
              "2",
              "Request a quote",
              "The client describes the job, adds the location and a preferred appointment time in South African time, and can attach up to three reference photos.",
            ],
            [
              "3",
              "Agree terms in versions",
              "The provider replies with itemised fees, a proposed appointment, duration, notes and an expiry date. The client can accept, decline or request changes, and every revision keeps the earlier versions. A quote can require a 25 percent deposit with bank details included; the booking is only created after the provider confirms the EFT landed and the slot is still free.",
            ],
            [
              "4",
              "Do the work, then close the loop",
              "Each booking gets a private message thread and in app notifications. The job is marked complete only after both people confirm it, each side can rate the other once, and the provider records the amount and method of payment on the completed booking.",
            ],
          ].map(([step, title, body]) => (
            <div key={step} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
              <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                {step}
              </span>
              <h3 className="mb-2.5 text-base font-bold text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Tech stack">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {([
            [
              "Frontend",
              ["React 18 and TypeScript", "Vite and Tailwind CSS", "React Router for client, provider and admin shells", "TanStack Query for server state", "Framer Motion and Lucide icons"],
            ],
            [
              "API",
              ["NestJS 10 on Node 24", "Cookie based sessions with Google sign in", "Scrypt password hashing and rate limited auth endpoints", "Origin checks on mutating requests"],
            ],
            [
              "Data",
              ["PostgreSQL with Prisma ORM and migrations", "Separate tables for quotes, slots, bookings and payments", "Transactions with row locks around slot and quote writes"],
            ],
            [
              "Trust and admin",
              ["Verification submissions reviewed by administrators", "Audit reasons on administrative actions", "Session revocation when an account is suspended", "Complaint handling inside the app"],
            ],
            [
              "Files and reminders",
              ["Listing photos and verification evidence kept off the public web", "Files served through authenticated API endpoints", "A scheduled worker triggers booking reminders on a cron"],
            ],
            [
              "Deployment",
              ["Vercel hosting for the web app and API", "Prisma migrations applied before new code serves traffic", "Environment based configuration for database, mail and storage"],
            ],
          ] as [string, string[]][]).map(([title, items]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-7">
              <h3 className="mb-4 text-base font-bold text-foreground">{title}</h3>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Key features">
        <div className="grid gap-6 lg:grid-cols-2">
          <FeatureShot
            src="/atlasveld/services.jpg"
            alt="Atlasveld services page with category filters and listing cards showing work photos"
            icon={<Search className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Service discovery"
          >
            <p>
              Published listings can be searched by keyword, category and service area, then narrowed by budget and
              rating. Cards lead with real work photos, the provider name and the starting price, so comparing options
              takes seconds.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/atlasveld/listing-detail.jpg"
            alt="Listing detail page for Knotless braids showing a large work photo, price range and a verified provider"
            icon={<Star className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Listings with trust signals"
          >
            <p>
              A listing page puts the gallery, estimated price range and verified badge up front, with a direct path to
              the provider profile and previous reviews. Providers can publish up to twenty portfolio photos and mark
              example prices on their work.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/atlasveld/quote-request.jpg"
            alt="Quote request form with job description, service location and South African time appointment fields"
            icon={<FileText className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Quote requests that keep their history"
          >
            <p>
              The client describes the job, the location and a preferred appointment time, with up to three reference
              photos. The provider answers with itemised fees, a proposed time and an expiry date, and revisions keep
              every earlier version readable.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/atlasveld/provider-dashboard.jpg"
            alt="Provider dashboard with a verification prompt, activity list of requests and an up next booking card"
            icon={<CalendarDays className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Provider dashboard"
          >
            <p>
              Providers land on their activity: new requests, confirmed bookings and what is up next, with the
              verification prompt kept visible until the profile is approved. Listings, working hours and business
              insights sit one click away.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/atlasveld/client-activity.jpg"
            alt="Client activity page with booking and quote request cards, account verification and help panels"
            icon={<Bell className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Bookings and quotes in one view"
          >
            <p>
              Clients track quote requests and bookings from a single activity page, with counts for upcoming and
              completed work. In app notifications cover quote replies, booking changes, new messages and reviews.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/atlasveld/working-hours.jpg"
            alt="Working hours page where a provider sets a weekly schedule and availability"
            icon={<Clock3 className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Availability providers control"
          >
            <p>
              Providers set weekly working hours once, and acceptance of a quote checks the requested appointment
              against existing bookings before a confirmed booking is created. Reschedules and cancellations feed back
              into the same schedule.
            </p>
          </FeatureShot>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm sm:p-8">
          <h3 className="mb-5 text-base font-bold text-foreground">Also implemented</h3>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {implementedExtras.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </CaseSection>

      <CaseSection eyebrow="Architecture">
        <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-8">
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <ArchBox
              title="Browser"
              lines={["React and TypeScript SPA", "Screens, forms and dashboards", "Calls stay on the same origin under /api"]}
            />
            <div className="flex items-center justify-center" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 text-secondary lg:rotate-0" />
            </div>
            <ArchBox
              dark
              title="NestJS API"
              lines={["Sessions, validation and permissions", "Quote, booking and review rules", "Transactions around schedule writes"]}
            />
            <div className="flex items-center justify-center" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 text-secondary lg:rotate-0" />
            </div>
            <ArchBox
              title="PostgreSQL via Prisma"
              lines={["Accounts, profiles and sessions", "Listings, quotes, bookings and payments", "Messages, notifications and reviews"]}
            />
          </div>

          <div className="mt-6 border-t border-primary/10 pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Supporting services</p>
            <div className="grid gap-4 md:grid-cols-3">
              <ArchBox
                title="Private file storage"
                lines={["Work photos and verification evidence", "Served through the API, never public by default"]}
              />
              <ArchBox
                title="Reminder worker"
                lines={["Runs on a cron schedule", "Calls a protected API endpoint", "Sends due booking reminders"]}
              />
              <ArchBox
                title="Google sign in"
                lines={["OAuth identity alongside email accounts", "Same profile and role setup after sign in"]}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            [
              "The browser never touches the database",
              "Every action is a same origin API call. The API reads the signed in user from an httpOnly session cookie, checks the request origin, then runs the business rules in a service before anything is saved.",
            ],
            [
              "Quotes and bookings are different records",
              "A quote can be revised five times before a booking exists, a slot can be taken while a deposit is being confirmed, and payment is recorded after completion. Separate records let each of those states change independently.",
            ],
            [
              "One timezone, everywhere",
              "Preferred times, accepted appointments, working hours and reminders all use South African time, so the time a client picks is the time the provider sees and the schedule checks against.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
              <h3 className="mb-2.5 text-base font-bold text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Technical challenges">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <CalendarDays className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mb-3 text-lg font-bold text-foreground">Two clients, one slot</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              Two clients can accept quotes for the same provider and overlapping times, and deposits make it worse
              because payment happens outside the app while both clocks are ticking. Acceptance now runs in a
              transaction that locks the provider row, rechecks for overlapping bookings, and moves losing deposit
              pending quotes to a SlotUnavailable state instead of silently double booking. Integration tests race
              concurrent confirmations and deposit acceptances against each other.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <CreditCard className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mb-3 text-lg font-bold text-foreground">Money that moves outside the app</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              Atlasveld does not process EFT payments, so pretending otherwise would corrupt the booking state. The
              quote carries the deposit amount and bank details, the client pays directly, and the provider confirms
              receipt in the app. Only then is a booking created, and only if the time is still available. The same
              pattern applies after the job: final payment is made directly, then recorded with its amount and method.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mb-3 text-lg font-bold text-foreground">Trust that survives edits</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              A verification badge means nothing if a verified provider can quietly change their business name
              afterwards. Profile edits lock the account row, compare the identity fields, and drop the account back
              to Basic until an administrator reviews it again. Administrators cannot approve their own submissions,
              verification documents only load through admin endpoints, and suspending an account revokes its
              sessions immediately.
            </p>
          </div>
        </div>
        <div className="mt-5 flex gap-3 rounded-[1.5rem] border border-secondary/25 bg-secondary/10 p-6">
          <MessageSquareText className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
          <p className="text-sm leading-7 text-muted-foreground">
            <strong className="text-foreground">Auth hardening came with the marketplace rules.</strong> Passwords are
            hashed with scrypt and per user salts, sessions live in httpOnly cookies, mutating routes check the request
            origin, and auth endpoints are rate limited in the database. Verification reviewers still have to confirm
            phone and email ownership by hand, because the app deliberately does not claim to check them automatically.
          </p>
        </div>
      </CaseSection>

      <CaseSection eyebrow="Design evolution">
        <div className="grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-[1.5rem] border border-white/60 bg-white shadow-sm">
            <div className="flex items-center justify-between bg-[#f3efe8] px-5 py-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Before</span>
              <span className="text-xs text-muted-foreground">Light dashboard concept</span>
            </div>
            <img
              src="/atlasveld/dashboard-before.jpg"
              alt="Early light themed provider dashboard concept with summary numbers and an activity list"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <figcaption className="px-6 py-4 text-sm leading-6 text-muted-foreground">
              The first provider dashboard concept: a light, card based admin layout that could have sat inside any
              SaaS product.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-[1.5rem] border border-white/60 bg-[#0b1017] shadow-sm">
            <div className="flex items-center justify-between bg-[#151a21] px-5 py-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">After</span>
              <span className="text-xs text-white/60">Shipped Atlasveld dashboard</span>
            </div>
            <img
              src="/atlasveld/dashboard-after.jpg"
              alt="Shipped dark provider dashboard with verification prompt and wide ATLASVELD wordmark footer"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <figcaption className="bg-cream/85 px-6 py-4 text-sm leading-6 text-muted-foreground">
              The shipped dashboard: black and deep blue surfaces, condensed display type for headings, and the wide
              Atlasveld wordmark closing the page.
            </figcaption>
          </figure>
        </div>
        <ul className="mt-6 grid gap-4 text-sm leading-7 text-muted-foreground md:grid-cols-3">
          <li className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
            <strong className="text-foreground">Activity replaced charts.</strong> Early concepts led with analytics
            widgets. The shipped dashboard leads with the verification prompt, the request queue and the next booking,
            because that is what a provider opens the app to check.
          </li>
          <li className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
            <strong className="text-foreground">One theme across three shells.</strong> Landing, client and provider
            screens share the dark theme tokens and condensed headings, while long reading and form pages such as
            listing detail and quote requests stay light so dense content stays comfortable to read.
          </li>
          <li className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
            <strong className="text-foreground">Brand became part of the layout.</strong> The stretched ATLASVELD
            wordmark in the footer, the arched gallery frames on the home page and the floating trade tools all came
            from the same identity pass.
          </li>
        </ul>
      </CaseSection>

      <CaseSection eyebrow="Future improvements">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            [
              "Email and push delivery",
              "Notifications work inside the app today. Delivering them by email and push is the next step, along with the existing in app preferences deciding what leaves the product.",
            ],
            [
              "Online payments",
              "Deposits and final payments currently move by direct EFT and are confirmed by hand. Collecting and verifying payments inside Atlasveld would remove the manual confirmation step entirely.",
            ],
            [
              "Privacy controls",
              "Account settings cover profile, password and notification preferences. Data export, deletion controls and finer privacy settings for profiles are still to come.",
            ],
            [
              "Language and time zones",
              "Everything runs on South African time and English copy today. Locale and timezone settings would let the marketplace expand without a rewrite of the scheduling rules.",
            ],
            [
              "Richer provider insights",
              "Business insights already summarise responses and bookings. Listing view data is recorded, so turning views into quote conversion trends is a reporting feature, not new plumbing.",
            ],
            [
              "Stronger operations monitoring",
              "The admin health panel reports whether the API and database respond. Proper uptime monitoring and alerting would replace that panel for production operations.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-7">
              <h3 className="mb-2.5 flex items-center gap-2.5 text-base font-bold text-foreground">
                <UserCheck className="h-4.5 w-4.5 text-secondary" aria-hidden="true" />
                {title}
              </h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-[1.75rem] border border-primary bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">Try it</p>
            <h3 className="text-2xl font-bold">Atlasveld is live</h3>
            <p className="mt-2 text-sm leading-7 text-primary-foreground/85">
              Search for a service, publish a listing as a provider, or request a quote and follow it through to a
              completed booking.
            </p>
          </div>
          {project.liveUrl && project.liveUrl !== "#" ? (
            <Button asChild className="h-11 shrink-0 rounded-full bg-cream px-5 text-espresso hover:bg-white">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            </Button>
          ) : null}
        </div>
      </CaseSection>
    </>
  )
}

function EngageCaseStudy({ project }: { project: Project }) {
  const facts = [
    ["Role", "Full stack design and build"],
    ["Frontend", "React, TypeScript, Vite, Tailwind CSS"],
    ["API", "FastAPI (Python) with SQLAlchemy"],
    ["Database", "PostgreSQL, migrations with Alembic"],
    ["Files", "Cloudflare R2 for attachments and avatars"],
    ["Deployment", "Vercel, with a managed PostgreSQL database"],
  ]
  const implementedExtras = [
    "Direct and group conversations with unread counts",
    "Reactions, replies, forwarding and message deletion",
    "Mute, archive, pin, clear and rename conversations",
    "Statuses that disappear after 24 hours, with viewer lists",
    "A dashboard whose sections you can reorder or hide",
    "Crew bucket lists, polls, milestones and traditions",
    "Monthly crew recaps with plans, pot and aux totals",
    "People search by username or display name",
    "Privacy settings, blocked users and account deletion",
    "Web push subscriptions for notifications",
    "Email verification, password reset and Google sign in",
    "Linking a Google identity to an existing account",
  ]

  return (
    <>
      <CaseSection eyebrow="Project overview">
        <div className="grid gap-5 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="space-y-5 text-base leading-8 text-muted-foreground">
            <p>
              Engage is a South African social app built around small private circles instead of public feeds. You talk
              in direct and group chats, gather your people into a Crew with its own plans, shared pot and photo reel,
              pass a music ritual called the Aux around the crew once a day, and keep a calm personal wallet for
              budgets, bills and subscriptions.
            </p>
            <p>
              The product is deliberately quiet: no follower counts, no algorithmic feed, no strangers shouting. The
              unit of the app is the crew, and almost every screen is an answer to one question, what is happening
              with my people today.
            </p>
          </div>
          <div className="h-fit rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-7">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-secondary">At a glance</p>
            <dl className="space-y-3.5">
              {facts.map(([term, value]) => (
                <div key={term} className="border-b border-primary/10 pb-3.5 last:border-0 last:pb-0">
                  <dt className="text-xs font-bold uppercase tracking-[0.14em] text-foreground">{term}</dt>
                  <dd className="mt-1 text-sm text-muted-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <figure className="mt-8 overflow-hidden rounded-[1.75rem] border border-white/60 shadow-soft">
          <img
            src="/engage/landing-hero.jpg"
            alt="Engage landing page hero with the headline Talk. Listen. Live closer. Made for here. beside a photo of hands holding a phone"
            className="w-full"
          />
          <figcaption className="bg-cream/85 px-6 py-4 text-sm text-muted-foreground">
            The Engage landing page. The current hero leads with listening, because the daily aux ritual is now the
            heart of the product.
          </figcaption>
        </figure>
      </CaseSection>

      <CaseSection eyebrow="The problem">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            [
              "Group chats bury the plan",
              "Crew plans, photo dumps, links and the actual time everyone agreed on all end up in one scroll. Finding the plan later means scrolling past two hundred messages about parking.",
            ],
            [
              "Shared money lives in memory",
              "A pot for the next outing, the person who paid for drinks, the bill due on Friday. Without a record, contributions are tracked by whoever has the best memory, and money conversations turn awkward.",
            ],
            [
              "Music sharing has no ritual",
              "Songs get dropped in chat and forgotten within the hour. Nobody knows whose turn it is to share, and the one great track from last Tuesday is buried forever.",
            ],
            [
              "Feeds reward strangers",
              "Mainstream social apps optimise for reach and engagement. For the five people you actually eat with, you need private rooms and a shared history, not an audience.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm sm:p-8">
              <h3 className="mb-3 text-lg font-bold text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground">
          Engage answers by giving each small circle a structured home: one place for the conversation, one for the
          plans, one for the money, and one small daily ritual that gives the crew a reason to open the app together.
        </p>
      </CaseSection>

      <CaseSection eyebrow="The solution">
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            [
              "1",
              "Start with your people",
              "Profiles are found by username or display name, public profile pages stay quiet and by design, and privacy settings and blocking keep the circle yours.",
            ],
            [
              "2",
              "Give the crew a home",
              "Each Crew holds plans with RSVPs, a shared Pot for contributions and expenses, a Reel of photos and notes, a bucket list, polls, milestones, traditions and a crew chat.",
            ],
            [
              "3",
              "Pass the Aux every day",
              "One member per day, in rotation, posts one song. Everyone reacts, the week builds a playlist, and the month becomes the crew Soundtrack of Us.",
            ],
            [
              "4",
              "Keep money calm",
              "The Wallet tracks income and expenses by category, monthly budgets, savings goals, subscriptions and registered bills, with upcoming bills surfaced before they are due. It is a planner, not a bank.",
            ],
          ].map(([step, title, body]) => (
            <div key={step} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
              <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground">
                {step}
              </span>
              <h3 className="mb-2.5 text-base font-bold text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Tech stack">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {([
            [
              "Frontend",
              ["React and TypeScript with Vite", "Tailwind CSS and React Router", "WebSocket client for realtime chat events", "Browser push subscription for notifications"],
            ],
            [
              "API",
              ["FastAPI (Python) with Pydantic schemas", "Routers split by domain: auth, conversations, crews, wallet, statuses, push, users", "Session cookies with configurable lifetimes"],
            ],
            [
              "Realtime",
              ["WebSocket endpoint for messages, presence and typing", "Delivery marking when a device reconnects", "Message recovery endpoint for anything missed while offline"],
            ],
            [
              "Data",
              ["PostgreSQL accessed through SQLAlchemy", "Alembic migrations for schema evolution", "Separate models for crews, wallet, aux entries, statuses and blocks"],
            ],
            [
              "Files and images",
              ["Cloudflare R2 object storage for attachments and avatars", "Server side image handling before storage", "Media served back through the API"],
            ],
            [
              "Accounts and deployment",
              ["Email verification and password reset tokens with short TTLs", "Google sign in and account linking", "Vercel hosting with a managed PostgreSQL database"],
            ],
          ] as [string, string[]][]).map(([title, items]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-7">
              <h3 className="mb-4 text-base font-bold text-foreground">{title}</h3>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                    <Check className="mt-1.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Key features">
        <div className="grid gap-6 lg:grid-cols-2">
          <FeatureShot
            src="/engage/dashboard.jpg"
            alt="Engage dashboard with a crew card, todays aux song card and the month so far budget summary"
            icon={<LayoutDashboard className="h-4.5 w-4.5" aria-hidden="true" />}
            title="A dashboard that greets you"
          >
            <p>
              The home screen answers three things at once: your crews, today song and whose turn it is, and how the
              month is tracking against budget. The sections can be reordered or hidden from preferences, so heavy
              wallet users and crew organisers see different homes.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/engage/chat.jpg"
            alt="Messages screen with the conversation list beside an open crew chat thread"
            icon={<MessageSquareText className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Chat with presence and manners"
          >
            <p>
              Direct and group conversations sit beside presence (last seen just now) and live updates over a
              WebSocket. Messages support reactions, replies, forwarding and attachments, and conversations can be
              muted, archived, pinned or cleared.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/engage/crew-plans.jpg"
            alt="Crew plans tab showing a beach day plan and a braai plan with going responses"
            icon={<Users className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Crew plans you can RSVP to"
          >
            <p>
              Plans carry a time, place and status from idea to confirmed to done, with going, maybe and out responses
              counted in public. The same crew home holds the bucket list, polls, milestones, traditions and recap.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/engage/crew-pot.jpg"
            alt="Crew pot tab showing a balance of R258 with contribution and expense history"
            icon={<PiggyBank className="h-4.5 w-4.5" aria-hidden="true" />}
            title="A shared pot, every cent visible"
          >
            <p>
              Contributions and expenses are recorded against the crew with notes and dates, and the balance is always
              on screen. Money stops depending on anyone remembering who paid for what.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/engage/aux-landing.jpg"
            alt="Pass the Aux landing section with a turntable photo and the weeks song cards"
            icon={<Music className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Pass the Aux: one song, one person, every day"
          >
            <p>
              The turn rotates through crew members by date and the server enforces it: only the member whose turn it
              is can post, and only once per day. Reactions, the weekly playlist and monthly Soundtrack of Us turn a
              habit into a shared catalogue.
            </p>
          </FeatureShot>

          <FeatureShot
            src="/engage/wallet.jpg"
            alt="Engage Wallet showing money left to plan, committed spending, upcoming bills and the December budget summary"
            icon={<Wallet className="h-4.5 w-4.5" aria-hidden="true" />}
            title="Wallet: calmer money by month"
          >
            <p>
              Income, expenses and category budgets roll into one monthly view, with goals that accept contributions,
              subscriptions on their billing cycle and bills listed before they are due. It plans the month without
              pretending to be a bank account.
            </p>
          </FeatureShot>
        </div>

        <div className="mt-6 rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm sm:p-8">
          <h3 className="mb-5 text-base font-bold text-foreground">Also implemented</h3>
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {implementedExtras.map((item) => (
              <li key={item} className="flex gap-2.5 text-sm leading-6 text-muted-foreground">
                <Check className="mt-1.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </CaseSection>

      <CaseSection eyebrow="Architecture">
        <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-8">
          <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
            <ArchBox
              title="Browser"
              lines={["React and TypeScript SPA", "Chat client over WebSocket", "Push subscription for notifications"]}
            />
            <div className="flex items-center justify-center" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 text-secondary lg:rotate-0" />
            </div>
            <ArchBox
              dark
              title="FastAPI service"
              lines={["Auth, conversations, crews, wallet and statuses", "Same origin checks on sensitive routes", "Business rules live in the service layer"]}
            />
            <div className="flex items-center justify-center" aria-hidden="true">
              <ArrowRight className="h-5 w-5 rotate-90 text-secondary lg:rotate-0" />
            </div>
            <ArchBox
              title="PostgreSQL via SQLAlchemy"
              lines={["Users, profiles and sessions", "Messages, crews and aux entries", "Wallet records, statuses and push subscriptions"]}
            />
          </div>

          <div className="mt-6 border-t border-primary/10 pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Supporting services</p>
            <div className="grid gap-4 md:grid-cols-3">
              <ArchBox
                title="Cloudflare R2 storage"
                lines={["Chat attachments and avatars", "Images processed before upload"]}
              />
              <ArchBox
                title="Web Push"
                lines={["VAPID keys and subscriptions", "Notification delivery to browsers"]}
              />
              <ArchBox
                title="Google Identity"
                lines={["Sign in with Google", "Linking to an existing email account"]}
              />
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {[
            [
              "Realtime with a safety net",
              "Messages, presence and typing travel over one WebSocket, but the REST API stays the source of truth. A recovery endpoint returns missed messages after a reconnect, so a dropped socket never means a lost conversation.",
            ],
            [
              "Rules enforced on the server",
              "The aux turn is derived from crew membership and the date, and the API rejects out of turn posts and second posts on the same day. The client is polite; the server is strict.",
            ],
            [
              "Membership gates every crew query",
              "Crew reads and writes resolve the crew through the requesting member first. Plans, pot entries, polls and aux posts are invisible to everyone outside the crew by construction.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
              <h3 className="mb-2.5 text-base font-bold text-foreground">{title}</h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
      </CaseSection>

      <CaseSection eyebrow="Technical challenges">
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <MessageSquareText className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mb-3 text-lg font-bold text-foreground">Realtime that survives a dropped socket</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              Presence, typing and delivery only feel magical when they never lie. The socket layer marks messages
              delivered on reconnect, refreshes last seen on disconnect and clears stale typing indicators, while a
              recovery page on the REST side resyncs anything missed. Clients send with idempotency keys so a retry
              never posts the same message twice.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <Music className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mb-3 text-lg font-bold text-foreground">A ritual the server has to referee</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              Pass the Aux only works if the turn is fair. The server derives whose turn it is from the crew roster and
              the calendar date, refuses posts from anyone else, and refuses a second song on the same day. Reactions
              are limited to a fixed emoji set so the ritual stays readable on every device. Fairness becomes code,
              not etiquette.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-7 shadow-sm">
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
              <Wallet className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mb-3 text-lg font-bold text-foreground">Money maths that agree everywhere</h3>
            <p className="text-sm leading-7 text-muted-foreground">
              The dashboard, the wallet page and the landing story all quote the same numbers, so the summary is
              computed once on the server: income, spending, budget totals and left to plan for the month, plus
              subscriptions normalised to a monthly figure and bills sorted by due date. One definition of committed
              spending means the three screens never disagree.
            </p>
          </div>
        </div>
        <div className="mt-5 flex gap-3 rounded-[1.5rem] border border-secondary/25 bg-secondary/10 p-6">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
          <p className="text-sm leading-7 text-muted-foreground">
            <strong className="text-foreground">Local shortcuts stay local.</strong> A one click dev login exists for
            development, and it is hard disabled when the environment is production or the token does not match.
            Registration verification and password reset tokens expire quickly, auth endpoints are rate limited, and
            sensitive crew routes require a same origin request.
          </p>
        </div>
      </CaseSection>

      <CaseSection eyebrow="Design evolution">
        <div className="grid gap-5 md:grid-cols-2">
          <figure className="overflow-hidden rounded-[1.5rem] border border-white/60 bg-white shadow-sm">
            <div className="flex items-center justify-between bg-[#f3efe8] px-5 py-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Before</span>
              <span className="text-xs text-muted-foreground">Discovery era landing</span>
            </div>
            <img
              src="/engage/landing-before.jpg"
              alt="Earlier Engage landing hero reading Talk. Discover. Live closer. Made for here."
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top"
            />
            <figcaption className="px-6 py-4 text-sm leading-6 text-muted-foreground">
              The deployed landing before the rework: the hero promised discovery, finding what is around you, and the
              product around it matched that ambition.
            </figcaption>
          </figure>
          <figure className="overflow-hidden rounded-[1.5rem] border border-white/60 bg-[#0b1017] shadow-sm">
            <div className="flex items-center justify-between bg-[#151a21] px-5 py-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-white">After</span>
              <span className="text-xs text-white/60">Current listening first landing</span>
            </div>
            <img
              src="/engage/landing-after.jpg"
              alt="Current Engage landing hero reading Talk. Listen. Live closer. Made for here."
              loading="lazy"
              className="aspect-[16/10] w-full object-cover object-top"
            />
            <figcaption className="bg-cream/85 px-6 py-4 text-sm leading-6 text-muted-foreground">
              The current hero swaps discovery for listening. The aux ritual, crews and wallet now carry the story,
              and the nearby discovery surface was removed from the app.
            </figcaption>
          </figure>
        </div>
        <ul className="mt-6 grid gap-4 text-sm leading-7 text-muted-foreground md:grid-cols-3">
          <li className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
            <strong className="text-foreground">From places to people.</strong> The discovery routes and nearby
            place cards were cut from the build. What survived is the opposite bet: your existing people, in a private
            room, every day.
          </li>
          <li className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
            <strong className="text-foreground">The aux got its own stage.</strong> A lavender landing section with
            the turntable visual and the week song cards now explains the ritual before anyone signs up, with names
            like Pure, Waya Waya, Check Please and Ungukuphila doing the selling.
          </li>
          <li className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm">
            <strong className="text-foreground">The dashboard became a greeting.</strong> Instead of a grid of
            feature widgets, the home screen is your crew, today song and the month so far, in that order, with
            sections you can reorder to taste.
          </li>
        </ul>
      </CaseSection>

      <CaseSection eyebrow="Future improvements">
        <div className="grid gap-5 md:grid-cols-2">
          {[
            [
              "Play the song in place",
              "Aux entries carry a link today. Embedded previews and richer cards would keep the crew inside the ritual instead of sending them out to another app.",
            ],
            [
              "Reminders that use the push channel",
              "Push subscriptions already exist. Bill due dates and aux turn nudges are the obvious first residents, so the wallet and the ritual can tap you on the shoulder.",
            ],
            [
              "Payments behind the pot",
              "Contributions and expenses are recorded today, while the money itself still moves outside Engage. Real payments would close the loop the pot opened.",
            ],
            [
              "Shareable crew recaps",
              "Monthly recaps summarise plans, pot, reel moments and aux artists inside the app. A designed share card would let crews carry their Soundtrack of Us outside.",
            ],
            [
              "Reel albums by month",
              "The Reel mixes photos and notes in one stream. Grouping it into monthly albums would make the crew history browsable the way the recap already is.",
            ],
            [
              "Public profiles with a little more signal",
              "Profile pages are intentionally quiet. Interests or prompts could help new connections start a conversation without turning Engage into a feed.",
            ],
          ].map(([title, body]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/60 bg-cream/75 p-6 shadow-sm sm:p-7">
              <h3 className="mb-2.5 flex items-center gap-2.5 text-base font-bold text-foreground">
                <Music className="h-4.5 w-4.5 text-secondary" aria-hidden="true" />
                {title}
              </h3>
              <p className="text-sm leading-7 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-[1.75rem] border border-primary bg-primary p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div className="max-w-xl">
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">Try it</p>
            <h3 className="text-2xl font-bold">Engage is live</h3>
            <p className="mt-2 text-sm leading-7 text-primary-foreground/85">
              Make an account, start a crew, and pass the aux to your favourite person.
            </p>
          </div>
          {project.liveUrl && project.liveUrl !== "#" ? (
            <Button asChild className="h-11 shrink-0 rounded-full bg-cream px-5 text-espresso hover:bg-white">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Live demo
              </a>
            </Button>
          ) : null}
        </div>
      </CaseSection>
    </>
  )
}

export function ProjectCaseStudyPage() {
  const { slug } = useParams()
  const { content, error, loading } = useContent()

  if (loading) {
    return (
      <main className="app-frame min-h-screen">
        <Navigation page="caseStudy" />
        <div className="flex min-h-screen items-center justify-center px-6 pt-24 text-sm font-medium text-muted-foreground">
          Loading project…
        </div>
      </main>
    )
  }

  const project = content?.projects.find((item) => item.slug === slug)

  if (error || !content || !project) {
    return (
      <main className="app-frame min-h-screen">
        <Navigation page="caseStudy" />
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 pt-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-secondary">Project case study</p>
          <h1 className="text-2xl font-bold text-foreground">{error || !content ? "Project details could not load" : "Project not found"}</h1>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {error || "This project may have been removed or its link may have changed."}
          </p>
          <Button asChild className="mt-2 rounded-full bg-primary px-5 text-primary-foreground">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              Back to portfolio
            </Link>
          </Button>
        </div>
      </main>
    )
  }

  const relatedProjects = content.projects.filter((item) => item.id !== project.id).slice(0, 2)
  const isAtlasveld = project.slug === "atlasveld" || project.title === "ATLASVELD"
  const isEngage = project.slug === "engage"

  return (
    <main className="app-frame min-h-screen">
      <Navigation page="caseStudy" />
      <div className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
        <Link to="/" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/60 bg-cream/70 px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-cream">
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>

        <article>
          <header className="max-w-4xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-secondary">Project case study</p>
              <h1 className={`mb-5 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl ${project.title === "ATLASVELD" ? "font-michroma text-3xl tracking-[0.08em] sm:text-4xl lg:text-5xl" : ""}`}>
                {project.title}
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">{project.description}</p>
              <div className="mt-7">
                <ProjectLinks project={project} />
              </div>
          </header>

          {isAtlasveld ? (
            <AtlasveldCaseStudy project={project} />
          ) : isEngage ? (
            <EngageCaseStudy project={project} />
          ) : (
            <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-[1.2fr_0.8fr]">
              <section className="rounded-[1.75rem] border border-white/60 bg-cream/75 p-7 shadow-sm sm:p-9">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Overview</p>
                <h2 className="mb-4 text-2xl font-bold text-foreground">What it does</h2>
                <p className="text-base leading-8 text-muted-foreground">{project.description}</p>
              </section>

              <section className="rounded-[1.75rem] border border-white/60 bg-cream/75 p-7 shadow-sm sm:p-9">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-secondary">Technology</p>
                <h2 className="mb-5 text-2xl font-bold text-foreground">Built with</h2>
                <div className="flex flex-wrap gap-2.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-secondary/15 bg-secondary/10 px-3.5 py-2 text-sm font-medium text-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          )}
        </article>

        {relatedProjects.length > 0 && (
          <section className="mt-14 border-t border-primary/10 pt-9">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-foreground">More projects</h2>
              <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-foreground">
                All projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedProjects.map((item) => (
                <Link
                  key={item.id}
                  to={`/projects/${encodeURIComponent(item.slug)}`}
                  className="group flex items-center gap-4 rounded-2xl border border-white/60 bg-cream/65 p-3 transition-all hover:-translate-y-0.5 hover:bg-cream/90 hover:shadow-soft"
                >
                  <img src={item.imageUrl} alt="" className="h-16 w-20 rounded-xl object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className={`block font-semibold text-foreground ${item.title === "ATLASVELD" ? "font-michroma text-xs tracking-[0.08em]" : ""}`}>{item.title}</span>
                    <span className="mt-1 block line-clamp-1 text-xs text-muted-foreground">{item.description}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-secondary transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
