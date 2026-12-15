import { apiRequest, ApiError, type Profile } from "@/lib/api"

export type AdminUser = {
  username: string
}

export type AdminOverview = {
  projects: number
  services: number
  tools: number
  skills: number
  stats: number
  messages: number
  unreadMessages: number
}

export type ContactMessage = {
  id: number
  name: string
  email: string
  subject: string
  message: string
  readAt: string | null
  createdAt: string
}

export type EntityRecord = Record<string, unknown>

export const ENTITY_PATHS = {
  projects: "projects",
  services: "services",
  tools: "tools",
  skills: "skills",
  stats: "stats",
} as const

export type EntityName = keyof typeof ENTITY_PATHS

async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  try {
    return await apiRequest<T>(path, { credentials: "include", ...init })
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      window.dispatchEvent(new Event("admin:unauthorized"))
    }
    throw error
  }
}

export const adminApi = {
  login(username: string, password: string) {
    return apiRequest<AdminUser>("/admin/login", {
      method: "POST",
      credentials: "include",
      body: JSON.stringify({ username, password }),
    })
  },

  logout() {
    return apiRequest<{ status: string }>("/admin/logout", { method: "POST", credentials: "include" })
  },

  me() {
    return adminRequest<AdminUser>("/admin/me")
  },

  overview() {
    return adminRequest<AdminOverview>("/admin/overview")
  },

  list<T = EntityRecord>(entity: EntityName) {
    return adminRequest<T[]>(`/admin/${ENTITY_PATHS[entity]}/`)
  },

  create<T = EntityRecord>(entity: EntityName, payload: unknown) {
    return adminRequest<T>(`/admin/${ENTITY_PATHS[entity]}/`, {
      method: "POST",
      body: JSON.stringify(payload),
    })
  },

  update<T = EntityRecord>(entity: EntityName, id: number, payload: unknown) {
    return adminRequest<T>(`/admin/${ENTITY_PATHS[entity]}/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload),
    })
  },

  remove(entity: EntityName, id: number) {
    return adminRequest<null>(`/admin/${ENTITY_PATHS[entity]}/${id}`, { method: "DELETE" })
  },

  profile() {
    return adminRequest<Profile>("/admin/profile")
  },

  updateProfile(payload: Profile) {
    return adminRequest<Profile>("/admin/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    })
  },

  messages() {
    return adminRequest<ContactMessage[]>("/admin/messages")
  },

  setMessageRead(id: number, read: boolean) {
    return adminRequest<ContactMessage>(`/admin/messages/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ read }),
    })
  },

  deleteMessage(id: number) {
    return adminRequest<null>(`/admin/messages/${id}`, { method: "DELETE" })
  },
}
