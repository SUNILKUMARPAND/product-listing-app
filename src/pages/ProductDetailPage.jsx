import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import Message from '../components/Message.jsx'
import Pagination from '../components/Pagination.jsx'
import Rating from '../components/Rating.jsx'
import { useBackToList } from '../hooks/useBackToList.js'
import { useResource } from '../hooks/useResource.js'
import { productUrl } from '../lib/api.js'
import { categoryName, formatPrice } from '../lib/format.js'

export default function ProductDetailPage() {
  const { id } = useParams()
  const goBack = useBackToList()
  const { data, loading, error, retry } = useResource([productUrl(id)])
  const product = data?.[0]
  const missing = error?.status === 404

  useEffect(() => {
    document.title = product ? product.title : 'Product'
  }, [product])

  return (
    <main className="detail-page">
      <button className="btn" onClick={goBack}>
        ← Back
      </button>
      {loading && <DetailSkeleton />}
      {missing && <Message title="Product not found" text="It may have been removed, or the link is wrong." />}
      {error && !missing && (
        <Message isError title="This product could not be loaded" text={error.message}>
          <button className="btn primary" onClick={retry}>
            Try again
          </button>
        </Message>
      )}
      {product && <ProductDetail key={product.id} product={product} />}
    </main>
  )
}

function ProductDetail({ product }) {
  const images = product.images?.length ? product.images : [product.thumbnail]
  const [photo, setPhoto] = useState(1)

  return (
    <article className="detail">
      <div>
        <div className="detail-image">
          <img key={photo} src={images[photo - 1]} alt={product.title} />
        </div>
        <Pagination label="Product photos" itemName="Photo" page={photo} pageCount={images.length} onPage={setPhoto} />
      </div>

      <div className="detail-info">
        <section>
          <h1>{product.title}</h1>
          <div className="price-row">
            <span className="price">{formatPrice(product.price)}</span>
            <Rating value={product.rating} />
          </div>
          <p>
            <strong>Brand:</strong> {product.brand || 'Not specified'}
          </p>
          <p>
            <strong>Category:</strong> {categoryName(product.category)}
          </p>
        </section>
        <section>
          <h2>Description</h2>
          <p>{product.description}</p>
        </section>
        {product.reviews?.length > 0 && (
          <section>
            <h2>Reviews</h2>
            {product.reviews.map((r, i) => (
              <div key={i} className="review">
                <h3>{r.reviewerName}</h3>
                <Rating value={r.rating} />
                <p>{r.comment}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </article>
  )
}

function DetailSkeleton() {
  return (
    <div className="detail" role="status" aria-label="Loading product">
      <div className="detail-image skeleton" />
      <div className="detail-info">
        <section>
          <span className="skeleton line" />
          <span className="skeleton line short" />
        </section>
        <section>
          <span className="skeleton line" />
          <span className="skeleton line" />
        </section>
      </div>
    </div>
  )
}
