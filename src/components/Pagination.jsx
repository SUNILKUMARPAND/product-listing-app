import { pageWindow } from '../lib/filters.js'

/** Numbered pager, used for product pages and for a product's photos. */
export default function Pagination({ label, itemName, page, pageCount, onPage }) {
  if (pageCount <= 1) return null
  return (
    <nav className="pagination" aria-label={label}>
      <button disabled={page === 1} onClick={() => onPage(page - 1)}>
        ← Previous
      </button>
      {pageWindow(page, pageCount).map((n) => (
        <button key={n} aria-label={`${itemName} ${n}`} aria-current={n === page ? 'true' : undefined} onClick={() => onPage(n)}>
          {n}
        </button>
      ))}
      <button disabled={page === pageCount} onClick={() => onPage(page + 1)}>
        Next →
      </button>
    </nav>
  )
}
