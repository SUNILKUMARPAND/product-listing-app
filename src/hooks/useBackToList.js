import { useLocation, useNavigate } from 'react-router'

/**
 * Going back in history restores the listing with its filters, page and scroll
 * position. A product opened from a direct link has no listing to go back to,
 * so it opens the full one.
 */
export function useBackToList() {
  const navigate = useNavigate()
  const { state } = useLocation()
  return () => (state?.fromList ? navigate(-1) : navigate('/'))
}
