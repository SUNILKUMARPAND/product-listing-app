const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', trailingZeroDisplay: 'stripIfInteger' })
export const formatPrice = (n) => money.format(n)

/** "home-decoration" -> "Home Decoration" */
export const categoryName = (slug) => slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
