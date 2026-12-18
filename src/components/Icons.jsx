function Icon({ size = 20, children, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const MenuIcon = () => (
  <Icon size={26}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </Icon>
)
export const SearchIcon = () => (
  <Icon size={18}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="m15.5 15.5 5 5" />
  </Icon>
)
export const FilterIcon = () => (
  <Icon>
    <path d="M4 6h16M7 12h10M10 18h4" />
  </Icon>
)
export const CloseIcon = () => (
  <Icon>
    <path d="M6 6l12 12M18 6 6 18" />
  </Icon>
)
export const CartIcon = () => (
  <Icon size={24}>
    <path d="M2 4h3l2.6 11h10.8L21 7H6" />
    <circle cx="9" cy="19.5" r="1.3" fill="currentColor" />
    <circle cx="17" cy="19.5" r="1.3" fill="currentColor" />
  </Icon>
)
export const AccountIcon = () => (
  <Icon size={24}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="10" r="3" />
    <path d="M6.5 18.5c1.2-2.3 3-3.500 5.500-3.500s4.300 1.200 5.500 3.500" />
  </Icon>
)
export const UserIcon = () => (
  <Icon size={24} fill="currentColor">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-4 3-6 7-6s7 2 7 6z" />
  </Icon>
)
