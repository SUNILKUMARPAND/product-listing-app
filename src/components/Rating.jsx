/** Five stars filled to the exact rating, plus the number. */
export default function Rating({ value }) {
  return (
    <span className="rating" role="img" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
      <span className="stars">
        ★★★★★
        <span className="stars-fill" style={{ width: `${(value / 5) * 100}%` }}>
          ★★★★★
        </span>
      </span>
      ({value.toFixed(1)})
    </span>
  )
}
