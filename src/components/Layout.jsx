import { useState } from 'react'
import { Outlet, ScrollRestoration, useMatch } from 'react-router'
import { useBackToList } from '../hooks/useBackToList.js'
import Header from './Header.jsx'

export default function Layout() {
  const onList = Boolean(useMatch('/'))
  const backToList = useBackToList()
  // Open beside the grid on wide screens; a closed drawer on small ones.
  const [filtersOpen, setFiltersOpen] = useState(() => matchMedia('(min-width: 901px)').matches)

  // Away from the listing, the menu button returns to it with the filters open.
  const onMenu = () => {
    setFiltersOpen(onList ? !filtersOpen : true)
    if (!onList) backToList()
  }

  return (
    <>
      <Header onList={onList} filtersOpen={filtersOpen} onMenu={onMenu} />
      <Outlet context={{ filtersOpen, setFiltersOpen }} />
      <ScrollRestoration />
    </>
  )
}
