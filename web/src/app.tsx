import { Link, Route, Routes } from "react-router-dom"

import { AdminGuard } from "@/components/admin/admin-guard"
import { PublicSite } from "@/pages/public-site"
import { ProjectCaseStudyPage } from "@/pages/project-case-study"
import { EntityAdminPage } from "@/pages/admin/entity-page"
import { entityConfigs } from "@/pages/admin/entity-configs"
import { AdminLayout } from "@/pages/admin/layout"
import { AdminLoginPage } from "@/pages/admin/login"
import { AdminMessagesPage } from "@/pages/admin/messages"
import { AdminOverviewPage } from "@/pages/admin/overview"
import { AdminProfilePage } from "@/pages/admin/profile"

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-secondary">404</p>
      <h1 className="text-2xl font-bold text-foreground">Page not found</h1>
      <p className="text-sm text-muted-foreground">That page does not exist.</p>
      <Link to="/" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
        Back to the portfolio
      </Link>
    </div>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicSite />} />
      <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin"
        element={
          <AdminGuard>
            <AdminLayout />
          </AdminGuard>
        }
      >
        <Route index element={<AdminOverviewPage />} />
        <Route path="projects" element={<EntityAdminPage config={entityConfigs.projects} />} />
        <Route path="services" element={<EntityAdminPage config={entityConfigs.services} />} />
        <Route path="tools" element={<EntityAdminPage config={entityConfigs.tools} />} />
        <Route path="skills" element={<EntityAdminPage config={entityConfigs.skills} />} />
        <Route path="stats" element={<EntityAdminPage config={entityConfigs.stats} />} />
        <Route path="messages" element={<AdminMessagesPage />} />
        <Route path="profile" element={<AdminProfilePage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
