import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { Navigate, useLocation } from "react-router-dom"
import { Loader2 } from "lucide-react"

import { adminApi, type AdminUser } from "@/lib/admin-api"
import { ApiError } from "@/lib/api"

type AdminAuth = {
  user: AdminUser
  signOut: () => Promise<void>
}

const AdminAuthContext = createContext<AdminAuth | null>(null)

export function useAdminAuth() {
  const value = useContext(AdminAuthContext)
  if (!value) throw new Error("useAdminAuth must be used inside AdminGuard")
  return value
}

export function AdminGuard({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<"checking" | "authenticated" | "anonymous">("checking")
  const [user, setUser] = useState<AdminUser | null>(null)
  const location = useLocation()

  useEffect(() => {
    let cancelled = false

    adminApi
      .me()
      .then((result) => {
        if (cancelled) return
        setUser(result)
        setStatus("authenticated")
      })
      .catch((error) => {
        if (cancelled) return
        if (!(error instanceof ApiError && error.status === 401)) {
          console.error(error)
        }
        setStatus("anonymous")
      })

    const onUnauthorized = () => {
      setUser(null)
      setStatus("anonymous")
    }
    window.addEventListener("admin:unauthorized", onUnauthorized)
    return () => {
      cancelled = true
      window.removeEventListener("admin:unauthorized", onUnauthorized)
    }
  }, [])

  const value = useMemo<AdminAuth | null>(() => {
    if (!user) return null
    return {
      user,
      signOut: async () => {
        try {
          await adminApi.logout()
        } finally {
          setUser(null)
          setStatus("anonymous")
        }
      },
    }
  }, [user])

  if (status === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/30">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    )
  }

  if (status === "anonymous" || !value) {
    return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />
  }

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>
}
