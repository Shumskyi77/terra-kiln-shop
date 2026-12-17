import { formatPrice } from '../data/products.js'

const DELIVERY_LABELS = {
  courier: 'Courier',
  pickup: 'Pickup at the studio',
}

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return 'Demo session'
  }
}

export default function Account({ user, orders, onShop, onSignOut }) {
  return (
    <section className="subpage account" aria-labelledby="account-title">
      <div className="wrap">
        <button type="button" className="back-link" onClick={onShop}>
          <span aria-hidden="true">←</span> Back to shop
        </button>

        <div className="subpage__head">
          <h1 id="account-title" className="subpage__title">
            Your account
          </h1>
          <p className="subpage__intro">
            Profile and demo order history for this browser session.
          </p>
        </div>

        <div className="account__grid">
          <div className="account__profile">
            <h2 className="account__section-title">Profile</h2>
            <dl className="profile-list">
              <div className="profile-row">
                <dt>Name</dt>
                <dd>{user.name}</dd>
              </div>
              <div className="profile-row">
                <dt>Email</dt>
                <dd>{user.email}</dd>
              </div>
            </dl>

            <p className="account__note">
              Demo account — credentials are not stored or sent anywhere.
            </p>

            <div className="account__actions">
              <button type="button" className="btn btn--ghost" onClick={onSignOut}>
                Sign out
              </button>
              <button type="button" className="text-btn" onClick={onShop}>
                Back to shop
              </button>
            </div>
          </div>

          <div className="account__orders" aria-labelledby="orders-title">
            <h2 id="orders-title" className="account__section-title">
              Order history
            </h2>

            {orders.length === 0 ? (
              <p className="account__empty">No orders yet in this demo.</p>
            ) : (
              <>
                <p className="account__orders-note">
                  Orders placed during this demo session. No payment was taken.
                </p>
                <ul className="order-list">
                  {orders.map((order) => {
                    const count = order.items.reduce(
                      (sum, item) => sum + item.qty,
                      0,
                    )
                    return (
                      <li className="order-item" key={order.number}>
                        <div className="order-item__head">
                          <span className="order-item__num">{order.number}</span>
                          <span className="order-item__total">
                            {formatPrice(order.total)}
                          </span>
                        </div>
                        <p className="order-item__meta">
                          {formatDate(order.placedAt)} · {count}{' '}
                          {count === 1 ? 'piece' : 'pieces'} ·{' '}
                          {DELIVERY_LABELS[order.delivery] || order.delivery}
                        </p>
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
