import { useEffect, useEffectEvent, useRef, useState } from 'react'

const always = () => true

/**
 * Text-field state that commits after a pause in typing. `value` is the
 * committed string; if it changes from outside (e.g. "Clear all") the draft
 * follows. Drafts that fail `isValid` are never committed.
 */
export function useDraft(value, onCommit, { delay, isValid = always }) {
  const [draft, setDraft] = useState(value)
  const committed = useRef(value)

  const commit = () => {
    if (draft === committed.current || !isValid(draft)) return
    committed.current = draft
    onCommit(draft)
  }
  const commitLater = useEffectEvent(commit)

  useEffect(() => {
    if (value === committed.current) return
    committed.current = value
    setDraft(value)
  }, [value])

  useEffect(() => {
    const timer = setTimeout(() => commitLater(), delay)
    return () => clearTimeout(timer)
  }, [draft, delay])

  return [draft, setDraft, commit]
}
