import { useState } from 'react'
import { toggle } from '../lib/filters.js'
import CheckboxGroup from './CheckboxGroup.jsx'
import { CloseIcon, SearchIcon } from './Icons.jsx'
import PriceFilter from './PriceFilter.jsx'

export default function FilterSidebar({ filters, updateFilters, categories, brands, onClose }) {
  const [find, setFind] = useState('')

  return (
    <aside className="sidebar" id="filters" aria-label="Filters">
      <button className="sidebar-close" onClick={onClose}>
        <CloseIcon /> Close filters
      </button>

      <div className="search">
        <SearchIcon />
        <input type="search" placeholder="Search..." aria-label="Find a category or brand" value={find} onChange={(e) => setFind(e.target.value)} />
      </div>

      <CheckboxGroup
        title="Categories"
        {...categories}
        selected={filters.categories}
        onToggle={(slug) => updateFilters((f) => ({ categories: toggle(f.categories, slug) }))}
        find={find}
        initialCount={6}
      />
      <PriceFilter min={filters.min} max={filters.max} onChange={(range) => updateFilters(() => range)} />
      <CheckboxGroup
        title="Brands"
        {...brands}
        selected={filters.brands}
        onToggle={(brand) => updateFilters((f) => ({ brands: toggle(f.brands, brand) }))}
        find={find}
        initialCount={5}
      />
    </aside>
  )
}
