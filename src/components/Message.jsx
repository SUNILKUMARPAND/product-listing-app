/** Centered notice for errors, empty results and missing pages. */
export default function Message({ title, text, isError = false, children }) {
  return (
    <div className="message" role={isError ? 'alert' : 'status'}>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
      {children}
    </div>
  )
}
