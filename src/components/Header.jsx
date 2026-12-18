import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useDraft } from '../hooks/useDraft.js'
import { useFilters } from '../hooks/useFilters.js'
import { AccountIcon, CartIcon, MenuIcon, SearchIcon, UserIcon } from './Icons.jsx'

export default function Header({ onList, filtersOpen, onMenu }) {
  return (
    <header className="header">
      <button className="menu-btn" aria-label={onList ? 'Toggle filters' : 'Back to filters'} aria-expanded={onList ? filtersOpen : undefined} onClick={onMenu}>
        <MenuIcon />
      </button>
      {onList ? <ListSearch /> : <JumpSearch />}
      {/* Decorative, as in the design: cart and accounts are outside this app's scope. */}
      <div className="header-icons" aria-hidden="true">
        <CartIcon />
        <AccountIcon />
        <UserIcon />
      </div>
    </header>
  )
}

/** On the listing, results update as you type. */
function ListSearch() {
  const { filters, updateFilters } = useFilters()
  const [draft, setDraft, commit] = useDraft(filters.q, (q) => updateFilters(() => ({ q })), { delay: 250 })
  return <SearchForm value={draft} onChange={setDraft} onSubmit={commit} />
}

/** Elsewhere, Enter opens the listing with that search. */
function JumpSearch() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  return <SearchForm value={text} onChange={setText} onSubmit={() => text.trim() && navigate(`/?${new URLSearchParams({ q: text.trim() })}`)} />
}

function SearchForm({ value, onChange, onSubmit }) {
  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        onSubmit()
      }}
    >
      <SearchIcon />
      <input type="search" placeholder="Search products..." aria-label="Search products" value={value} onChange={(e) => onChange(e.target.value)} />
    </form>
  )
}
