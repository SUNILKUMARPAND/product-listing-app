import { Link } from 'react-router'
import { formatPrice } from '../lib/format.js'
import Rating from './Rating.jsx'

export default function ProductCard({ product }) {
  return (
    // fromList tells the detail page that going back returns to this exact listing.
    <Link className="card" to={`/product/${product.id}`} state={{ fromList: true }}>
      <div className="card-image">
        <img src={product.thumbnail} alt="" loading="lazy" />
      </div>
      <h2 title={product.title}>{product.title}</h2>
      <div className="price-row">
        <span className="price">{formatPrice(product.price)}</span>
        <Rating value={product.rating} />
      </div>
    </Link>
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="card" aria-hidden="true">
      <div className="card-image skeleton" />
      <span className="skeleton line" />
      <span className="skeleton line short" />
    </div>
  )
}
