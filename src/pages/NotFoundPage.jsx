import { Link } from 'react-router'
import Message from '../components/Message.jsx'

export default function NotFoundPage() {
  return (
    <main className="detail-page">
      <Message title="Page not found">
        <Link className="btn primary" to="/">
          See all products
        </Link>
      </Message>
    </main>
  )
}
