// Pure filter logic: URL <-> filters, combined filtering, brand list, paging.

export const PAGE_SIZE = 8

const toPrice = (raw) => (raw !== null && raw.trim() !== '' && Number(raw) >= 0 && Number.isFinite(Number(raw)) ? raw.trim() : '')
const unique = (list) => [...new Set(list.filter(Boolean))]

/** Read filters from the URL. Anything malformed falls back to "no filter". */
export function parseFilters(params) {
  const page = Number(params.get('page'))
  return {
    q: params.get('q') || '',
    categories: unique(params.getAll('category')),
    brands: unique(params.getAll('brand')),
    min: toPrice(params.get('min')),
    max: toPrice(params.get('max')),
    page: Number.isInteger(page) && page > 0 ? page : 1,
  }
}

export function toParams({ q, categories, brands, min, max, page }) {
  const params = new URLSearchParams()
  if (q) params.set('q', q)
  for (const c of categories) params.append('category', c)
  for (const b of brands) params.append('brand', b)
  if (min !== '') params.set('min', min)
  if (max !== '') params.set('max', max)
  if (page > 1) params.set('page', String(page))
  return params
}

export const hasFilters = (f) => Boolean(f.q.trim() || f.categories.length || f.brands.length || f.min !== '' || f.max !== '')

/** Products must match every active filter. Categories were already applied by the API. */
export function filterProducts(products, { q, brands, min, max }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const brandSet = new Set(brands)
  return products.filter((p) => {
    if (min !== '' && p.price < Number(min)) return false
    if (max !== '' && p.price > Number(max)) return false
    if (brandSet.size && !brandSet.has(p.brand)) return false
    const text = `${p.title} ${p.brand || ''} ${p.category}`.toLowerCase()
    return words.every((w) => text.includes(w))
  })
}

/**
 * Unique brands in the fetched products, A-Z. A selected brand that the current
 * categories do not contain stays listed, so it can still be unticked.
 */
export function brandOptions(products, selected = []) {
  return unique([...products.map((p) => p.brand), ...selected]).sort((a, b) => a.localeCompare(b))
}

export function paginate(items, page, size = PAGE_SIZE) {
  const pageCount = Math.max(1, Math.ceil(items.length / size))
  const current = Math.min(page, pageCount)
  return { pageCount, page: current, items: items.slice((current - 1) * size, current * size) }
}

/** Up to `width` consecutive page numbers around the current page. */
export function pageWindow(page, pageCount, width = 5) {
  const start = Math.max(1, Math.min(page - Math.floor(width / 2), pageCount - width + 1))
  return Array.from({ length: Math.min(width, pageCount) }, (_, i) => start + i)
}

export const toggle = (list, value) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value])
