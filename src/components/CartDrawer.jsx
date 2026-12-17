import { useEffect, useRef } from 'react'
import {
  FREE_SHIPPING_OVER,
  formatPrice,
} from '../data/products.js'

const FOCUSABLE =
  'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

export default function CartDrawer({
  lines,
  subtotal,
  shipping,
  total,
  onClose,
  onUpdateQty,
  onRemove,
  onCheckout,
  onBrowse,
}) {
  const drawerRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [])

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      onClose()
      return
    }

    if (event.key !== 'Tab') return

    const root = drawerRef.current
    if (!root) return

    const focusable = Array.from(root.querySelectorAll(FOCUSABLE))
    if (focusable.length === 0) return

    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    const active = document.activeElement

    if (event.shiftKey) {
      if (active === first || !root.contains(active)) {
        event.preventDefault()
        last.focus()
      }
    } else if (active === last || !root.contains(active)) {
      event.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="drawer-layer">
      <button
        type="button"
        className="drawer-backdrop"
        onClick={onClose}
        tabIndex={-1}
        aria-label="Close cart"
      />
      <aside
        id="cart-drawer"
        ref={drawerRef}
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        tabIndex={-1}
        onKeyDown={handleKeyDown}
      >
        <div className="cart-drawer__head">
          <h2 id="cart-title">Your cart</h2>
          <button
            ref={closeRef}
            type="button"
            className="cart-drawer__close"
            onClick={onClose}
            aria-label="Close cart"
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="cart-drawer__body">
          {lines.length === 0 ? (
            <div className="cart-empty">
              <p className="cart-empty__title">Your cart is empty.</p>
              <p className="cart-empty__text">
                Nothing from Batch 214 is on your shelf yet. Twelve pieces are
                waiting in the catalogue.
              </p>
              <a
                className="btn btn--primary"
                href="#shop"
                onClick={(event) => {
                  event.preventDefault()
                  onBrowse()
                }}
              >
                Browse batch 214{' '}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          ) : (
            <ul className="cart-lines" aria-label="Cart items">
              {lines.map((line) => (
                <li className="cart-line" key={line.id}>
                  <div className="cart-thumb">
                    <img
                      src={line.image}
                      alt={`${line.name}, ${line.glazeName} glaze`}
                      width="1024"
                      height="1024"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="cart-line__info">
                    <div className="cart-line__head">
                      <h3>{line.name}</h3>
                      <p className="cart-line__price">
                        {formatPrice(line.lineTotal)}
                      </p>
                    </div>
                    <p className="cart-line__meta">
                      {line.glazeName} · {line.spec}
                    </p>

                    <div className="cart-line__controls">
                      <div
                        className="qty qty--small"
                        role="group"
                        aria-label={`Quantity for ${line.name}`}
                      >
                        <button
                          type="button"
                          className="qty__btn"
                          onClick={() => onUpdateQty(line.id, line.qty - 1)}
                          disabled={line.qty <= 1}
                          aria-label={`Decrease quantity of ${line.name}`}
                        >
                          <span aria-hidden="true">−</span>
                        </button>
                        <output
                          className="qty__value"
                          aria-live="polite"
                          aria-label={`Quantity: ${line.qty}`}
                        >
                          {line.qty}
                        </output>
                        <button
                          type="button"
                          className="qty__btn"
                          onClick={() => onUpdateQty(line.id, line.qty + 1)}
                          disabled={line.qty >= line.stock}
                          aria-label={`Increase quantity of ${line.name}`}
                        >
                          <span aria-hidden="true">+</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        className="text-btn cart-line__remove"
                        onClick={() => onRemove(line.id)}
                        aria-label={`Remove ${line.name} from cart`}
                      >
                        Remove
                      </button>
                    </div>

                    {line.qty >= line.stock && (
                      <p className="cart-line__limit">
                        All {line.stock} in this batch are in your cart.
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <div className="cart-drawer__foot">
            <dl className="cart-totals">
              <div className="cart-totals__row">
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="cart-totals__row">
                <dt>Shipping</dt>
                <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
              </div>
            </dl>
            <p className="cart-shipping-note">
              {shipping === 0
                ? 'Shipping is free on this order.'
                : `Free shipping on orders over ${formatPrice(FREE_SHIPPING_OVER)}.`}
            </p>
            <div className="cart-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <button
              type="button"
              className="btn btn--primary cart-drawer__checkout"
              onClick={onCheckout}
            >
              Checkout{' '}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
