import { useState } from 'react'

/** A titled checkbox list. Long lists are cut short; ticked options always stay visible. */
export default function CheckboxGroup({ title, options, selected, onToggle, find, initialCount, loading, error, retry }) {
  const [expanded, setExpanded] = useState(false)

  const needle = find.trim().toLowerCase()
  const shown = needle
    ? options.filter((o) => o.label.toLowerCase().includes(needle))
    : options.filter((o, i) => expanded || i < initialCount || selected.includes(o.value))

  return (
    <fieldset className="filter-group" aria-busy={loading}>
      <legend>{title}</legend>
      {loading && Array.from({ length: initialCount }, (_, i) => <span key={i} className="skeleton line" />)}
      {error && (
        <p className="field-error" role="alert">
          Could not load {title.toLowerCase()}.{' '}
          <button type="button" className="link" onClick={retry}>
            Retry
          </button>
        </p>
      )}
      {!loading && !error && !shown.length && <p className="muted">{needle ? 'No match.' : 'None available.'}</p>}
      {!loading &&
        shown.map((o) => (
          <label key={o.value} className="check">
            <input type="checkbox" checked={selected.includes(o.value)} onChange={() => onToggle(o.value)} />
            {o.label}
          </label>
        ))}
      {!loading && !needle && options.length > initialCount && (
        <button type="button" className="link" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Show fewer' : `Show all ${options.length}`}
        </button>
      )}
    </fieldset>
  )
}
