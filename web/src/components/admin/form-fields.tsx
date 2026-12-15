export type FieldType = "text" | "textarea" | "number" | "url" | "tags" | "select" | "color"

export type FieldDef = {
  name: string
  label: string
  type?: FieldType
  options?: { label: string; value: string }[]
  placeholder?: string
  help?: string
  wide?: boolean
  min?: number
  max?: number
}

type FormFieldsProps = {
  fields: FieldDef[]
  values: Record<string, string>
  errors: Record<string, string>
  onChange: (name: string, value: string) => void
}

const inputClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-secondary disabled:opacity-60"

export function FormFields({ fields, values, errors, onChange }: FormFieldsProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {fields.map((field) => {
        const value = values[field.name] ?? ""
        const error = errors[field.name]
        const id = `admin-${field.name}`
        return (
          <div key={field.name} className={field.wide || field.type === "textarea" || field.type === "tags" ? "sm:col-span-2" : ""}>
            <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-foreground">
              {field.label}
            </label>

            {field.type === "textarea" ? (
              <textarea
                id={id}
                rows={4}
                value={value}
                placeholder={field.placeholder}
                onChange={(event) => onChange(field.name, event.target.value)}
                aria-invalid={Boolean(error)}
                className={`${inputClass} resize-y`}
              />
            ) : field.type === "select" ? (
              <select
                id={id}
                value={value}
                onChange={(event) => onChange(field.name, event.target.value)}
                aria-invalid={Boolean(error)}
                className={inputClass}
              >
                {(field.options ?? []).map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            ) : field.type === "color" ? (
              <div className="flex items-center gap-3">
                <input
                  id={id}
                  type="color"
                  value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#61DAFB"}
                  onChange={(event) => onChange(field.name, event.target.value)}
                  aria-invalid={Boolean(error)}
                  className="h-11 w-14 cursor-pointer rounded-lg border border-border bg-background p-1"
                />
                <input
                  type="text"
                  value={value}
                  onChange={(event) => onChange(field.name, event.target.value)}
                  className={inputClass}
                  aria-label={`${field.label} hex value`}
                />
              </div>
            ) : (
              <input
                id={id}
                type={field.type === "number" ? "number" : field.type === "url" ? "text" : "text"}
                value={value}
                placeholder={field.placeholder}
                min={field.min}
                max={field.max}
                onChange={(event) => onChange(field.name, event.target.value)}
                aria-invalid={Boolean(error)}
                className={inputClass}
              />
            )}

            {field.help && !error && <p className="mt-1.5 text-xs text-muted-foreground">{field.help}</p>}
            {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
          </div>
        )
      })}
    </div>
  )
}
