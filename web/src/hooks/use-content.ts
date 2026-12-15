import { useCallback, useEffect, useState } from "react"

import { getContent, type Content } from "@/lib/api"

type State = {
  content: Content | null
  error: string | null
  loading: boolean
}

export function useContent() {
  const [state, setState] = useState<State>({ content: null, error: null, loading: true })

  const load = useCallback(async () => {
    setState((current) => ({ ...current, loading: true, error: null }))
    try {
      const content = await getContent()
      setState({ content, error: null, loading: false })
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not load the site content."
      setState({ content: null, error: message, loading: false })
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return { ...state, retry: load }
}
