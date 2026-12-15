import { useCallback, useEffect, useState } from "react"
import { Pencil, Trash2 } from "lucide-react"

import { FormFields } from "@/components/admin/form-fields"
import { Modal } from "@/components/admin/modal"
import { AddButton, EmptyState, ErrorBanner, PageHeader, Spinner } from "@/components/admin/ui"
import { adminApi, type EntityRecord } from "@/lib/admin-api"
import { ApiError } from "@/lib/api"
import type { EntityConfig } from "@/pages/admin/entity-configs"

export function EntityAdminPage({ config }: { config: EntityConfig }) {
  const [items, setItems] = useState<EntityRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [pageError, setPageError] = useState<string | null>(null)

  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [values, setValues] = useState<Record<string, string>>(config.emptyValues)
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setPageError(null)
    try {
      const result = await adminApi.list(config.entity)
      setItems(result)
    } catch (error) {
      setPageError(error instanceof Error ? error.message : `Could not load ${config.title.toLowerCase()}.`)
    } finally {
      setLoading(false)
    }
  }, [config.entity, config.title])

  useEffect(() => {
    void load()
  }, [load])

  const openCreate = () => {
    setEditingId(null)
    setValues(config.emptyValues)
    setFieldErrors({})
    setFormError(null)
    setFormOpen(true)
  }

  const openEdit = (item: EntityRecord) => {
    setEditingId(Number(item.id))
    setValues(config.serialize(item))
    setFieldErrors({})
    setFormError(null)
    setFormOpen(true)
  }

  const closeForm = () => {
    if (saving) return
    setFormOpen(false)
  }

  const save = async () => {
    if (saving) return
    setSaving(true)
    setFieldErrors({})
    setFormError(null)

    try {
      const payload = config.parse(values)
      if (editingId === null) {
        await adminApi.create(config.entity, payload)
      } else {
        await adminApi.update(config.entity, editingId, payload)
      }
      setFormOpen(false)
      await load()
    } catch (error) {
      if (error instanceof ApiError) {
        setFormError(error.message)
        if (error.fields) setFieldErrors(error.fields)
      } else {
        setFormError("Could not save. Please try again.")
      }
    } finally {
      setSaving(false)
    }
  }

  const remove = async (item: EntityRecord) => {
    const id = Number(item.id)
    if (!window.confirm(`Delete this ${config.singular}? This cannot be undone.`)) return

    setDeletingId(id)
    setPageError(null)
    try {
      await adminApi.remove(config.entity, id)
      setItems((current) => current.filter((entry) => Number(entry.id) !== id))
    } catch (error) {
      setPageError(error instanceof Error ? error.message : `Could not delete this ${config.singular}.`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <PageHeader
        title={config.title}
        description={config.description}
        action={<AddButton label={`New ${config.singular}`} onClick={openCreate} />}
      />

      {pageError && (
        <div className="mb-5">
          <ErrorBanner message={pageError} />
        </div>
      )}

      {loading ? (
        <Spinner label={`Loading ${config.title.toLowerCase()}…`} />
      ) : items.length === 0 ? (
        <EmptyState
          title={`No ${config.title.toLowerCase()} yet`}
          description={`Add your first ${config.singular} to show it on the portfolio.`}
          action={<AddButton label={`New ${config.singular}`} onClick={openCreate} />}
        />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  {config.columns.map((column) => (
                    <th
                      key={column.label}
                      className={`px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground ${column.className ?? ""}`}
                    >
                      {column.label}
                    </th>
                  ))}
                  <th className="w-28 px-5 py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => {
                  const id = Number(item.id)
                  return (
                    <tr key={id} className="border-b border-border last:border-0 hover:bg-muted/20">
                      {config.columns.map((column) => (
                        <td key={column.label} className={`px-5 py-4 align-middle ${column.className ?? ""}`}>
                          {column.render(item)}
                        </td>
                      ))}
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(item)}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            aria-label={`Edit ${config.singular}`}
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void remove(item)}
                            disabled={deletingId === id}
                            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive disabled:opacity-50"
                            aria-label={`Delete ${config.singular}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={formOpen}
        title={editingId === null ? `New ${config.singular}` : `Edit ${config.singular}`}
        description={editingId === null ? `Add a ${config.singular} to the site.` : `Update this ${config.singular}.`}
        onClose={closeForm}
        footer={
          <div className="flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={closeForm}
              disabled={saving}
              className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted disabled:opacity-60"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => void save()}
              disabled={saving}
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        }
      >
        {formError && (
          <div className="mb-5">
            <ErrorBanner message={formError} />
          </div>
        )}
        <FormFields
          fields={config.fields}
          values={values}
          errors={fieldErrors}
          onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
        />
      </Modal>
    </div>
  )
}
