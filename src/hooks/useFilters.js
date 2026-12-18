import { useMemo } from 'react'
import { useSearchParams } from 'react-router'
import { parseFilters, toParams } from '../lib/filters.js'

// The router renders URL changes in a transition, so the rendered filters can
// briefly lag behind the URL. Updates therefore start from the URL itself;
// otherwise the second of two quick clicks would undo the first.
const currentFilters = () => parseFilters(new URLSearchParams(window.location.search))

/**
 * The URL query is the single source of truth for filters. That is what keeps
 * them applied after Back, a refresh, or opening a shared link.
 */
export function useFilters() {
  const [params, setParams] = useSearchParams()
  const filters = useMemo(() => parseFilters(params), [params])

  // flushSync makes checkboxes respond at once instead of after the transition.
  const replace = (next) => setParams(next, { replace: true, preventScrollReset: true, flushSync: true })

  /** Takes a function from the current filters to the changed fields. Always returns to page 1. */
  const updateFilters = (change) => {
    const current = currentFilters()
    replace(toParams({ ...current, ...change(current), page: 1 }))
  }
  const clearFilters = () => replace({})
  const setPage = (page) => setParams(toParams({ ...currentFilters(), page }))

  return { filters, updateFilters, setPage, clearFilters }
}
