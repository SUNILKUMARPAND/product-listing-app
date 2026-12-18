import { useDraft } from '../hooks/useDraft.js'

// Both fields are drafted together as "min|max" so they commit as one change.
const split = (range) => range.split('|')

function rangeError(range) {
  const [min, max] = split(range)
  if (Number(min) < 0 || Number(max) < 0) return 'Prices cannot be negative.'
  if (min !== '' && max !== '' && Number(min) > Number(max)) return 'Min must not be more than Max.'
  return null
}
const isValid = (range) => !rangeError(range)

/** Applies by itself shortly after typing stops; Apply or Enter does it right away. */
export default function PriceFilter({ min, max, onChange }) {
  const onCommit = (range) => {
    const [nextMin, nextMax] = split(range)
    onChange({ min: nextMin, max: nextMax })
  }
  const [draft, setDraft, commit] = useDraft(`${min}|${max}`, onCommit, { delay: 500, isValid })
  const [draftMin, draftMax] = split(draft)
  const error = rangeError(draft)
  const field = { type: 'number', min: 0, step: 'any', 'aria-invalid': Boolean(error), 'aria-describedby': error ? 'price-error' : undefined }

  return (
    <form
      className="filter-group"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        commit()
      }}
    >
      <h2>Price Range</h2>
      <div className="price-inputs">
        <input {...field} placeholder="Min" aria-label="Minimum price" value={draftMin} onChange={(e) => setDraft(`${e.target.value}|${draftMax}`)} />
        <input {...field} placeholder="Max" aria-label="Maximum price" value={draftMax} onChange={(e) => setDraft(`${draftMin}|${e.target.value}`)} />
      </div>
      {error && (
        <p className="field-error" id="price-error" role="alert">
          {error}
        </p>
      )}
      <button className="btn primary" type="submit" disabled={Boolean(error)}>
        Apply
      </button>
    </form>
  )
}
