// DummyJSON client with a small in-memory cache. Cached data can be read
// synchronously, so going back to the listing renders at once and the browser
// can restore the scroll position.

const BASE = 'https://dummyjson.com/products'
// limit=0 means "all". Only the fields the cards and filters need.
const LIST_QUERY = '?limit=0&select=title,price,rating,brand,category,thumbnail'

export const categoriesUrl = () => `${BASE}/categories`
export const productUrl = (id) => `${BASE}/${encodeURIComponent(id)}`

/** One request per selected category, or the whole catalogue when none is selected. */
export const listUrls = (categories) =>
  categories.length ? categories.map((c) => `${BASE}/category/${encodeURIComponent(c)}${LIST_QUERY}`) : [BASE + LIST_QUERY]

const cache = new Map()
const inFlight = new Map()

export const peek = (url) => cache.get(url)

export function load(url) {
  if (cache.has(url)) return Promise.resolve(cache.get(url))
  if (!inFlight.has(url)) {
    const request = fetchJson(url)
      .then((data) => {
        cache.set(url, data)
        return data
      })
      .finally(() => inFlight.delete(url))
    inFlight.set(url, request)
  }
  return inFlight.get(url)
}

async function fetchJson(url) {
  let res
  try {
    res = await fetch(url, { signal: AbortSignal.timeout(15_000) })
  } catch (err) {
    throw new Error(
      err.name === 'TimeoutError' ? 'The server took too long to respond.' : 'Could not reach the server. Check your internet connection.',
      { cause: err },
    )
  }
  if (!res.ok) throw Object.assign(new Error(`The server returned an error (${res.status}).`), { status: res.status })
  return res.json()
}
