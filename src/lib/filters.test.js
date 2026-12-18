import assert from 'node:assert/strict'
import { test } from 'node:test'
import { brandOptions, filterProducts, hasFilters, pageWindow, paginate, parseFilters, toParams, toggle } from './filters.js'

const products = [
  { id: 1, title: 'iPhone X', brand: 'Apple', category: 'smartphones', price: 900 },
  { id: 2, title: 'Galaxy S8', brand: 'Samsung', category: 'smartphones', price: 500 },
  { id: 3, title: 'MacBook Pro', brand: 'Apple', category: 'laptops', price: 2000 },
  { id: 4, title: 'Eggs', category: 'groceries', price: 3 },
]
const none = parseFilters(new URLSearchParams())
const ids = (f) => filterProducts(products, { ...none, ...f }).map((p) => p.id)

test('filters survive a round trip through the URL', () => {
  const f = { q: 'pro max', categories: ['laptops', 'smartphones'], brands: ['Dolce & Gabbana', 'A, B'], min: '10', max: '99.5', page: 3 }
  assert.deepEqual(parseFilters(new URLSearchParams(toParams(f).toString())), f)
  assert.equal(toParams(none).toString(), '')
})

test('malformed URL values are ignored', () => {
  const f = parseFilters(new URLSearchParams('min=abc&max=-5&page=-2&brand=&category=a&category=a'))
  assert.deepEqual(f, { ...none, categories: ['a'] })
})

test('no filters returns everything', () => {
  assert.deepEqual(ids({}), [1, 2, 3, 4])
  assert.equal(hasFilters(none), false)
})

test('filters combine', () => {
  assert.deepEqual(ids({ brands: ['Apple'] }), [1, 3])
  assert.deepEqual(ids({ brands: ['Apple', 'Samsung'], max: '1000' }), [1, 2])
  assert.deepEqual(ids({ brands: ['Apple'], max: '1000', q: 'iph' }), [1])
  assert.deepEqual(ids({ brands: ['Samsung'], min: '501' }), [])
})

test('price bounds are inclusive and zero is a real bound', () => {
  assert.deepEqual(ids({ min: '500', max: '900' }), [1, 2])
  assert.deepEqual(ids({ max: '0' }), [])
})

test('brands are unique, sorted, skip missing, and keep the selected one', () => {
  assert.deepEqual(brandOptions(products), ['Apple', 'Samsung'])
  assert.deepEqual(brandOptions([products[3]], ['Oppo']), ['Oppo'])
})

test('paginate clamps out-of-range pages', () => {
  const r = paginate([1, 2, 3, 4, 5], 9, 2)
  assert.deepEqual(r, { pageCount: 3, page: 3, items: [5] })
  assert.equal(paginate([], 1).pageCount, 1)
})

test('pageWindow stays in bounds', () => {
  assert.deepEqual(pageWindow(1, 25), [1, 2, 3, 4, 5])
  assert.deepEqual(pageWindow(10, 25), [8, 9, 10, 11, 12])
  assert.deepEqual(pageWindow(25, 25), [21, 22, 23, 24, 25])
  assert.deepEqual(pageWindow(2, 3), [1, 2, 3])
})

test('toggle', () => {
  assert.deepEqual(toggle(['a'], 'b'), ['a', 'b'])
  assert.deepEqual(toggle(['a', 'b'], 'a'), ['b'])
})
