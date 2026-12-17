import { useEffect, useRef, useState } from 'react'
import {
  CLAY_BODY,
  FIRED,
  formatGrams,
  formatPrice,
} from '../data/products.js'

export default function ProductDialog({ product, inCartQty, onClose, onAdd }) {
  const [qty, setQty] = useState(1)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    const previousFocus = document.activeElement
    if (!dialog.open) dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true })
      }
    }
  }, [])

  const addable = Math.max(0, product.stock - inCartQty)
  const safeQty = Math.min(Math.max(1, qty), Math.max(1, addable))

  return (
    <dialog
      ref={dialogRef}
      className="product-dialog"
      aria-modal="true"
      aria-labelledby="product-dialog-title"
      aria-describedby="product-dialog-desc"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="product-dialog__scroll">
        <div className="pdp__top">
          <p className="index-label">
            {product.batch} · {product.categoryLabel}
          </p>
          <button
            type="button"
            className="pdp__close"
            onClick={onClose}
            aria-label={`Close ${product.name} details`}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>

        <div className="pdp__grid">
          <div className="pdp__visual">
            <div className="pdp__shelf">
              <img
                className="pdp__photo"
                src={product.image}
                alt={`${product.name}, ${product.glazeName} glaze`}
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <div className="pdp__info">
            <h2 id="product-dialog-title" className="pdp__title">
              {product.name}
            </h2>
            <p className="pdp__glaze">{product.glazeName}</p>
            <p className="pdp__price">{formatPrice(product.price)}</p>

            <p id="product-dialog-desc" className="pdp__desc">
              {product.description}
            </p>

            <dl className="spec-list">
              <div className="spec-row">
                <dt>Glaze</dt>
                <dd>{product.glazeName}</dd>
              </div>
              <div className="spec-row">
                <dt>Dimensions</dt>
                <dd>{product.dimensions}</dd>
              </div>
              <div className="spec-row">
                <dt>Weight</dt>
                <dd>{formatGrams(product.weight)}</dd>
              </div>
              <div className="spec-row">
                <dt>Clay body</dt>
                <dd>{CLAY_BODY}</dd>
              </div>
              <div className="spec-row">
                <dt>Fired</dt>
                <dd>{FIRED}</dd>
              </div>
              <div className="spec-row">
                <dt>Batch</dt>
                <dd>{product.batch}</dd>
              </div>
              <div className="spec-row">
                <dt>Stock</dt>
                <dd className={product.stock === 0 ? 'spec-row__out' : undefined}>
                  {product.stock === 0
                    ? 'Out of stock'
                    : `${product.stock} in stock`}
                </dd>
              </div>
            </dl>

            <div className="pdp__buy">
              {product.stock === 0 ? (
                <>
                  <button type="button" className="btn btn--primary pdp__add" disabled>
                    Sold out
                  </button>
                  <p className="pdp__note pdp__note--warn">
                    This piece has sold out. The rest of Batch 214 is still on
                    the shelf.
                  </p>
                </>
              ) : addable === 0 ? (
                <>
                  <button type="button" className="btn btn--primary pdp__add" disabled>
                    All stock in your cart
                  </button>
                  <p className="pdp__note">
                    You already have all {product.stock}{' '}
                    {product.stock === 1 ? 'piece' : 'pieces'} of this design in
                    your cart.
                  </p>
                </>
              ) : (
                <>
                  <div className="pdp__buy-row">
                    <div className="qty" role="group" aria-label="Quantity">
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() => setQty((current) => Math.max(1, current - 1))}
                        disabled={safeQty <= 1}
                        aria-label="Decrease quantity"
                      >
                        <span aria-hidden="true">−</span>
                      </button>
                      <output
                        className="qty__value"
                        aria-live="polite"
                        aria-label={`Quantity: ${safeQty}`}
                      >
                        {safeQty}
                      </output>
                      <button
                        type="button"
                        className="qty__btn"
                        onClick={() =>
                          setQty((current) => Math.min(addable, current + 1))
                        }
                        disabled={safeQty >= addable}
                        aria-label="Increase quantity"
                      >
                        <span aria-hidden="true">+</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      className="btn btn--primary pdp__add"
                      onClick={() => onAdd(safeQty)}
                    >
                      Add to cart
                    </button>
                  </div>
                  <p className="pdp__note">
                    {inCartQty > 0
                      ? `${inCartQty} already in your cart. `
                      : ''}
                    Free shipping over 300 zł.
                    {product.stock <= 5
                      ? ` Only ${product.stock} left in this batch.`
                      : ''}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
