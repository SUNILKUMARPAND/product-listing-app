import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router'
import FilterSidebar from '../components/FilterSidebar.jsx'
import { FilterIcon } from '../components/Icons.jsx'
import Message from '../components/Message.jsx'
import Pagination from '../components/Pagination.jsx'
import ProductCard, { ProductCardSkeleton } from '../components/ProductCard.jsx'
import { useFilters } from '../hooks/useFilters.js'
import { useResource } from '../hooks/useResource.js'
import { categoriesUrl, listUrls } from '../lib/api.js'
import { brandOptions, filterProducts, hasFilters, paginate, PAGE_SIZE } from '../lib/filters.js'

export default function ProductListPage() {
  const { filtersOpen, setFiltersOpen } = useOutletContext()
  const { filters, updateFilters, setPage, clearFilters } = useFilters()
  const [clearCount, setClearCount] = useState(0)
  const categories = useResource([categoriesUrl()])
  const listing = useResource(listUrls(filters.categories))

  useEffect(() => {
    document.title = 'Products'
  }, [])

  // The API applies the category filter; the rest is combined here.
  const products = listing.data?.flatMap((d) => d.products) ?? []
  const matches = filterProducts(products, filters)
  const { items, page, pageCount } = paginate(matches, filters.page)

  const clearAll = () => {
    clearFilters()
    setClearCount((n) => n + 1) // remounts the sidebar so half-typed values go too
  }

  return (
    <main className={`listing ${filtersOpen ? 'with-filters' : ''}`}>
      {filtersOpen && (
        <>
          <div className="backdrop" onClick={() => setFiltersOpen(false)} />
          <FilterSidebar
            key={clearCount}
            filters={filters}
            updateFilters={updateFilters}
            categories={{
              loading: categories.loading,
              error: categories.error,
              retry: categories.retry,
              options: categories.data?.[0].map((c) => ({ value: c.slug, label: c.name })) ?? [],
            }}
            brands={{
              loading: listing.loading,
              options: brandOptions(products, filters.brands).map((b) => ({ value: b, label: b })),
            }}
            onClose={() => setFiltersOpen(false)}
          />
        </>
      )}

      <section className="results" aria-label="Products" aria-busy={listing.loading}>
        <div className="results-head">
          <button className="filters-btn" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(!filtersOpen)}>
            <FilterIcon /> Filters
          </button>
          <span className="muted" role="status">
            {listing.loading && 'Loading products…'}
            {listing.data && `${matches.length} product${matches.length === 1 ? '' : 's'}`}
          </span>
          {hasFilters(filters) && (
            <button className="link" onClick={clearAll}>
              Clear all
            </button>
          )}
        </div>

        {listing.loading && (
          <div className="grid">
            {Array.from({ length: PAGE_SIZE }, (_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        )}
        {listing.error && (
          <Message isError title="Products could not be loaded" text={listing.error.message}>
            <button className="btn primary" onClick={listing.retry}>
              Try again
            </button>
          </Message>
        )}
        {listing.data && !items.length && (
          <Message title="No products match these filters" text="Try a wider price range or fewer filters." />
        )}
        {items.length > 0 && (
          <>
            <div className="grid">
              {items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            <Pagination label="Product pages" itemName="Page" page={page} pageCount={pageCount} onPage={setPage} />
          </>
        )}
      </section>
    </main>
  )
}
