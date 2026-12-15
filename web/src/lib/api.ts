export type Profile = {
  name: string
  role: string
  tagline: string
  heroIntro: string
  bio: string
  education: string
  school: string
  location: string
  email: string
  phone: string
  avatarHero: string
  avatarAbout: string
  resumeUrl: string
}

export type Service = {
  id: number
  icon: string
  title: string
  description: string
  accent: string
}

export type Tool = {
  id: number
  name: string
  color: string
  letter: string
  textColor: string | null
}

export type Project = {
  id: number
  slug: string
  title: string
  description: string
  imageUrl: string
  liveUrl: string
  githubUrl: string
  videoUrl: string
  tags: string[]
}

export type Skill = {
  id: number
  name: string
}

export type Stat = {
  id: number
  value: string
  label: string
}

export type Content = {
  profile: Profile
  services: Service[]
  tools: Tool[]
  projects: Project[]
  skills: Skill[]
  stats: Stat[]
}

export type ContactPayload = {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactResponse = {
  id: number
  message: string
}

const API_BASE = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "")

export class ApiError extends Error {
  status: number
  fields?: Record<string, string>

  constructor(message: string, status: number, fields?: Record<string, string>) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.fields = fields
  }
}

export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        ...(init?.body ? { "Content-Type": "application/json" } : {}),
        ...init?.headers,
      },
    })
  } catch {
    throw new ApiError("Could not reach the API. Is the server running?", 0)
  }

  const body = await response.json().catch(() => null)

  if (!response.ok) {
    const message =
      body && typeof body === "object" && "error" in body && typeof body.error === "string"
        ? body.error
        : `Request failed with status ${response.status}.`
    const fields =
      body && typeof body === "object" && "fields" in body && body.fields && typeof body.fields === "object"
        ? (body.fields as Record<string, string>)
        : undefined
    throw new ApiError(message, response.status, fields)
  }

  return body as T
}

export function getContent(): Promise<Content> {
  return apiRequest<Content>("/content")
}

export function sendContact(payload: ContactPayload): Promise<ContactResponse> {
  return apiRequest<ContactResponse>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  })
}
