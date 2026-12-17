import { useState } from 'react'
import { FREE_SHIPPING_OVER, formatPrice, shippingFor } from '../data/products.js'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const POSTCODE_PATTERN = /^\d{2}-\d{3}$/

const DELIVERY_OPTIONS = [
  {
    id: 'courier',
    title: 'Courier',
    meta: '2–4 working days across Poland',
  },
  {
    id: 'pickup',
    title: 'Pickup at the studio',
    meta: 'Warsaw studio, pickup time confirmed by email',
  },
]

const PAYMENT_OPTIONS = [
  { id: 'card', title: 'Card', meta: 'Mock payment' },
  { id: 'blik', title: 'BLIK', meta: 'Mock payment' },
  { id: 'transfer', title: 'Bank transfer', meta: 'Mock payment' },
]

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Enter your full name.'

  if (!values.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Enter an email in the format name@example.com.'
  }

  if (!values.street.trim()) errors.street = 'Enter your street address.'
  if (!values.city.trim()) errors.city = 'Enter your city.'

  if (!values.postcode.trim()) {
    errors.postcode = 'Enter your postcode.'
  } else if (!POSTCODE_PATTERN.test(values.postcode.trim())) {
    errors.postcode = 'Use the Polish format NN-NNN, for example 00-001.'
  }

  return errors
}

export default function Checkout({ lines, subtotal, user, onBack, onSubmit }) {
  const [values, setValues] = useState({
    name: user ? user.name : '',
    email: user ? user.email : '',
    street: '',
    city: '',
    postcode: '',
  })
  const [delivery, setDelivery] = useState('courier')
  const [payment, setPayment] = useState('card')
  const [errors, setErrors] = useState({})

  const courierCost = shippingFor(subtotal)
  const shippingCost = delivery === 'pickup' ? 0 : courierCost
  const total = subtotal + shippingCost

  function updateField(event) {
    const field = event.target.name
    setValues((prev) => ({ ...prev, [field]: event.target.value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    const firstError = ['name', 'email', 'street', 'city', 'postcode'].find(
      (key) => nextErrors[key],
    )
    if (firstError) {
      window.requestAnimationFrame(() => {
        document.getElementById(`checkout-${firstError}`)?.focus()
      })
      return
    }
    onSubmit({
      ...values,
      name: values.name.trim(),
      email: values.email.trim(),
      street: values.street.trim(),
      city: values.city.trim(),
      postcode: values.postcode.trim(),
      delivery,
      payment,
    })
  }

  return (
    <section className="subpage checkout" aria-labelledby="checkout-title">
      <div className="wrap">
        <button type="button" className="back-link" onClick={onBack}>
          <span aria-hidden="true">←</span> Back to shop
        </button>

        <div className="subpage__head">
         <h1 id="checkout-title" className="subpage__title">
           Checkout
         </h1>
          <p className="subpage__intro">
            This is a demo checkout. No payment is taken and no order leaves
            this page.
          </p>
        </div>

        <div className="checkout__grid">
          <form className="checkout__form" onSubmit={handleSubmit} noValidate>
            <fieldset className="form-section">
              <legend className="form-section__title">Contact</legend>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="checkout-name" className="field__label">
                    Full name
                  </label>
                  <input
                    id="checkout-name"
                    name="name"
                    className="field__control"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={updateField}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name ? 'checkout-name-error' : undefined}
                  />
                  {errors.name && (
                    <p id="checkout-name-error" className="field__error" aria-live="polite">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="checkout-email" className="field__label">
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    name="email"
                    className="field__control"
                    type="email"
                    autoComplete="email"
                    spellCheck={false}
                    autoCapitalize="none"
                    required
                    value={values.email}
                    onChange={updateField}
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email ? 'checkout-email-error' : undefined}
                  />
                  {errors.email && (
                    <p id="checkout-email-error" className="field__error" aria-live="polite">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            <fieldset className="form-section">
              <legend className="form-section__title">Delivery address</legend>
              <div className="form-grid">
                <div className="field field--full">
                  <label htmlFor="checkout-street" className="field__label">
                    Street address
                  </label>
                  <input
                    id="checkout-street"
                    name="street"
                    className="field__control"
                    type="text"
                    autoComplete="street-address"
                    required
                    value={values.street}
                    onChange={updateField}
                    aria-invalid={errors.street ? 'true' : undefined}
                    aria-describedby={errors.street ? 'checkout-street-error' : undefined}
                  />
                  {errors.street && (
                    <p id="checkout-street-error" className="field__error" aria-live="polite">
                      {errors.street}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="checkout-city" className="field__label">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    name="city"
                    className="field__control"
                    type="text"
                    autoComplete="address-level2"
                    required
                    value={values.city}
                    onChange={updateField}
                    aria-invalid={errors.city ? 'true' : undefined}
                    aria-describedby={errors.city ? 'checkout-city-error' : undefined}
                  />
                  {errors.city && (
                    <p id="checkout-city-error" className="field__error" aria-live="polite">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label htmlFor="checkout-postcode" className="field__label">
                    Postcode
                  </label>
                  <input
                    id="checkout-postcode"
                    name="postcode"
                    className="field__control"
                    type="text"
                    autoComplete="postal-code"
                    spellCheck={false}
                    required
                    placeholder="00-001…"
                    value={values.postcode}
                    onChange={updateField}
                    aria-invalid={errors.postcode ? 'true' : undefined}
                    aria-describedby={errors.postcode ? 'checkout-postcode-error' : undefined}
                  />
                  {errors.postcode && (
                    <p id="checkout-postcode-error" className="field__error" aria-live="polite">
                      {errors.postcode}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            <fieldset className="form-section">
              <legend className="form-section__title">Delivery</legend>
              <div className="choice-list">
                {DELIVERY_OPTIONS.map((option) => (
                  <label className="choice" key={option.id} htmlFor={`delivery-${option.id}`}>
                    <input
                      id={`delivery-${option.id}`}
                      type="radio"
                      name="delivery"
                      value={option.id}
                      checked={delivery === option.id}
                      onChange={() => setDelivery(option.id)}
                    />
                    <span className="choice__body">
                      <span className="choice__title">{option.title}</span>
                      <span className="choice__meta">{option.meta}</span>
                    </span>
                    <span className="choice__price">
                      {option.id === 'pickup'
                        ? '0 zł'
                        : courierCost === 0
                          ? 'Free'
                          : formatPrice(courierCost)}
                    </span>
                  </label>
                ))}
              </div>
              <p className="form-note">
                {delivery === 'pickup'
                  ? 'Pickup from the Warsaw studio costs nothing.'
                  : courierCost === 0
                    ? 'Courier shipping is free on orders over 300 zł.'
                    : `Courier shipping is ${formatPrice(courierCost)}; free on orders over ${formatPrice(FREE_SHIPPING_OVER)}.`}
              </p>
            </fieldset>

            <fieldset className="form-section">
              <legend className="form-section__title">Payment</legend>
              <div className="choice-list">
                {PAYMENT_OPTIONS.map((option) => (
                  <label className="choice" key={option.id} htmlFor={`payment-${option.id}`}>
                    <input
                      id={`payment-${option.id}`}
                      type="radio"
                      name="payment"
                      value={option.id}
                      checked={payment === option.id}
                      onChange={() => setPayment(option.id)}
                    />
                    <span className="choice__body">
                      <span className="choice__title">{option.title}</span>
                      <span className="choice__meta">{option.meta}</span>
                    </span>
                  </label>
                ))}
              </div>
              <p className="form-note">
                Payment is mocked in this demo — no card, BLIK or bank details
                are collected.
              </p>
            </fieldset>

            <div className="checkout__actions">
              <button type="submit" className="btn btn--primary checkout__submit">
                Place demo order <span className="arrow" aria-hidden="true">→</span>
              </button>
              <p className="checkout__note">
                Demo checkout — no payment is taken.
              </p>
            </div>
          </form>

          <aside className="checkout__summary" aria-labelledby="order-summary-title">
            <h2 id="order-summary-title" className="summary-title">
              Order summary
            </h2>
            <ul className="summary-lines">
              {lines.map((line) => (
                <li className="summary-line" key={line.id}>
                  <div className="summary-line__info">
                    <p className="summary-line__name">{line.name}</p>
                    <p className="summary-line__meta">
                      {line.glazeName} · {line.qty} × {formatPrice(line.price)}
                    </p>
                  </div>
                  <p className="summary-line__price">{formatPrice(line.lineTotal)}</p>
                </li>
              ))}
            </ul>

            <dl className="summary-totals">
              <div className="summary-totals__row">
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="summary-totals__row">
                <dt>Delivery</dt>
                <dd>{shippingCost === 0 ? 'Free' : formatPrice(shippingCost)}</dd>
              </div>
            </dl>

            <div className="summary-total">
              <span>Total</span> <strong>{formatPrice(total)}</strong>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
