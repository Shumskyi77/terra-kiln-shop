import { formatPrice } from '../data/products.js'

const DELIVERY_LABELS = {
  courier: 'Courier',
  pickup: 'Pickup at the studio',
}

const PAYMENT_LABELS = {
  card: 'Card',
  blik: 'BLIK',
  transfer: 'Bank transfer',
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

export default function Confirmation({ order, user, onShop, onAccount }) {
  const dateLabel = formatDate(order.placedAt)
  const itemCount = order.items.reduce((sum, item) => sum + item.qty, 0)

  return (
    <section className="subpage confirmation" aria-labelledby="confirmation-title">
      <div className="wrap">
        <p className="index-label">Order confirmed</p>
        <h1 id="confirmation-title" className="subpage__title">
          {order.number}
        </h1>
        <p className="confirmation__note">
          Demo checkout — no payment was taken.
        </p>

        <div className="confirmation__grid">
          <div className="confirmation__main">
            <h2 className="confirmation__section-title">Order summary</h2>
            <ul className="summary-lines">
              {order.items.map((item) => (
                <li className="summary-line" key={item.id}>
                  <div className="summary-line__info">
                    <p className="summary-line__name">{item.name}</p>
                    <p className="summary-line__meta">
                      {item.glazeName} · {item.qty} × {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="summary-line__price">{formatPrice(item.lineTotal)}</p>
                </li>
              ))}
            </ul>

            <dl className="summary-totals">
              <div className="summary-totals__row">
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div className="summary-totals__row">
                <dt>Delivery</dt>
                <dd>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd>
              </div>
            </dl>
            <div className="summary-total">
              <span>Total</span> <strong>{formatPrice(order.total)}</strong>
            </div>
          </div>

          <div className="confirmation__details">
            <h2 className="confirmation__section-title">Delivery</h2>
            <p className="confirmation__delivery">
              {DELIVERY_LABELS[order.delivery] || order.delivery}
            </p>
            <address className="confirmation__address">
              {order.customer.name}
              <br />
              {order.customer.street}
              <br />
              {order.customer.city} {order.customer.postcode}
              <br />
              {order.customer.email}
            </address>

            <h2 className="confirmation__section-title">Payment</h2>
            <p>
              {PAYMENT_LABELS[order.payment] || order.payment} · mock payment,
              no money moved.
            </p>

            <p className="confirmation__meta">
              Placed {dateLabel}. {itemCount} {itemCount === 1 ? 'piece' : 'pieces'}.
              This order exists only in this demo session.
            </p>
          </div>
        </div>

        <div className="confirmation__actions">
          <button type="button" className="btn btn--primary" onClick={onShop}>
            Back to shop <span className="arrow" aria-hidden="true">→</span>
          </button>
          {user && (
            <button type="button" className="btn btn--ghost" onClick={onAccount}>
              View account
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
