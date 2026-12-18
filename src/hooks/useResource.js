import { useCallback, useEffect, useState } from 'react'
import { load, peek } from '../lib/api.js'

/**
 * Load one or more URLs. Returns { data, loading, error, retry }, where data is
 * an array in the same order as `urls`. A response for URLs that are no longer
 * wanted is cached but never shown.
 */
export function useResource(urls) {
  const key = urls.join('\n')
  const [settled, setSettled] = useState({ key: null, error: null })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let current = true
    Promise.all(key.split('\n').map(load)).then(
      () => current && setSettled({ key, error: null }),
      (error) => current && setSettled({ key, error }),
    )
    return () => {
      current = false
    }
  }, [key, attempt])

  const retry = useCallback(() => {
    setSettled({ key: null, error: null })
    setAttempt((n) => n + 1)
  }, [])

  const data = urls.map(peek)
  if (data.every(Boolean)) return { data, loading: false, error: null, retry }
  const error = settled.key === key ? settled.error : null
  return { data: null, loading: !error, error, retry }
}
