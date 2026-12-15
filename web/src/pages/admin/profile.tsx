import { useEffect, useState } from "react"

import { FormFields, type FieldDef } from "@/components/admin/form-fields"
import { Card, ErrorBanner, PageHeader, Spinner, SuccessBanner } from "@/components/admin/ui"
import { adminApi } from "@/lib/admin-api"
import { ApiError, type Profile } from "@/lib/api"

const fields: FieldDef[] = [
  { name: "name", label: "Name" },
  { name: "role", label: "Role", placeholder: "Full Stack Developer" },
  { name: "tagline", label: "Tagline", wide: true, help: "Shown as the third line of the hero heading." },
  { name: "heroIntro", label: "Hero intro", type: "textarea", help: "The paragraph under the hero heading." },
  { name: "bio", label: "About bio", type: "textarea", help: "The second paragraph in the hero." },
  { name: "education", label: "Degree", placeholder: "BSc in Computer Science", help: "Shown as a credential under the hero actions." },
  { name: "school", label: "University / school", placeholder: "University of the People" },
  { name: "location", label: "Location" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "avatarAbout", label: "Portrait image", help: "Main hero portrait. Path in /public or an http(s) URL." },
  { name: "avatarHero", label: "Alternate portrait", help: "Fallback used if the main portrait is empty." },
  { name: "resumeUrl", label: "CV / resume URL", help: "Path in /public or an http(s) URL." },
]

const empty: Profile = {
  name: "",
  role: "",
  tagline: "",
  heroIntro: "",
  bio: "",
  education: "",
  school: "",
  location: "",
  email: "",
  phone: "",
  avatarHero: "",
  avatarAbout: "",
  resumeUrl: "",
}

export function AdminProfilePage() {
  const [values, setValues] = useState<Record<string, string>>({ ...empty })
  const [original, setOriginal] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [saved, setSaved] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false

    adminApi
      .profile()
      .then((profile) => {
        if (cancelled) return
        setOriginal(profile)
        setValues({ ...profile })
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Could not load the profile.")
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  const save = async () => {
    if (saving) return
    setSaving(true)
    setError(null)
    setSaved(null)
    setFieldErrors({})

    const payload: Profile = {
      name: values.name ?? "",
      role: values.role ?? "",
      tagline: values.tagline ?? "",
      heroIntro: values.heroIntro ?? "",
      bio: values.bio ?? "",
      education: values.education ?? "",
      school: values.school ?? "",
      location: values.location ?? "",
      email: values.email ?? "",
      phone: values.phone ?? "",
      avatarHero: values.avatarHero ?? "",
      avatarAbout: values.avatarAbout ?? "",
      resumeUrl: values.resumeUrl ?? "",
    }

    try {
      const profile = await adminApi.updateProfile(payload)
      setOriginal(profile)
      setValues({ ...profile })
      setSaved("Profile saved.")
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message)
        if (err.fields) setFieldErrors(err.fields)
      } else {
        setError("Could not save the profile.")
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Hero, about, and contact details used across the site."
        action={
          <button
            type="button"
            onClick={() => void save()}
            disabled={saving || loading || !original}
            className="self-start rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        }
      />

      {error && (
        <div className="mb-5">
          <ErrorBanner message={error} />
        </div>
      )}
      {saved && (
        <div className="mb-5">
          <SuccessBanner message={saved} />
        </div>
      )}

      {loading ? (
        <Spinner label="Loading profile…" />
      ) : (
        <Card>
          <FormFields
            fields={fields}
            values={values}
            errors={fieldErrors}
            onChange={(name, value) => {
              setValues((current) => ({ ...current, [name]: value }))
              setSaved(null)
            }}
          />
        </Card>
      )}
    </div>
  )
}
