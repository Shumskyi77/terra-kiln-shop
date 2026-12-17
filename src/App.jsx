/*
 * TERRA KILN - plan
 * Kind: Warsaw ceramics studio web shop.
 * Warm clay-body page, kiln-ink text, shelf hairlines, terracotta accent.
 * Newsreader display + Archivo body. Product photography, no SVG or emoji.
 * Views: home, checkout, login, register, account, confirmation.
 * Step 2: product dialog, persisted cart, checkout, mock auth.
 */

import { useEffect, useMemo, useRef, useState } from 'react'
import Home from './components/Home.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import ProductDialog from './components/ProductDialog.jsx'
import Checkout from './components/Checkout.jsx'
import Confirmation from './components/Confirmation.jsx'
import Auth from './components/Auth.jsx'
import Account from './components/Account.jsx'
import { findProduct, shippingFor } from './data/products.js'

const CART_KEY = 'terra-kiln-cart'
const USER_KEY = 'terra-kiln-user'

const NAV = [
  { href: '#shop', label: 'Shop' },
  { href: '#batches', label: 'Batches' },
  { href: '#studio', label: 'Studio' },
  { href: '#journal', label: 'Journal' },
]

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function loadStoredCart() {
  try {
    const raw = window.localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const items = []
    for (const entry of parsed) {
      if (!entry || typeof entry.id !== 'string') continue
      const product = findProduct(entry.id)
      if (!product || product.stock <= 0) continue
      const qty = Math.floor(Number(entry.qty))
      if (!Number.isFinite(qty) || qty < 1) continue
      const existing = items.find((item) =>
        item.id === product.id)
      if (existing) {
        existing.qty = Math.min(product.stock, existing.qty + qty)
      } else {
        items.push({ id: product.id, qty: Math.min(product.stock, qty) })
      }
    }
    return items
  } catch {
    return []
  }
}

function loadStoredUser() {
  try {
    const raw = window.localStorage.getItem(USER_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      typeof parsed.name !== 'string' ||
      typeof parsed.email !== 'string' ||
      !parsed.name.trim() ||
      !parsed.email.trim()
    ) {
      return null
    }
    return { name: parsed.name, email: parsed.email }
  } catch {
    return null
  }
}

function makeOrderNumber(orders) {
  let number = ''
  do {
    number = `TK-2026-${1000 + Math.floor(Math.random() * 9000)}`
  } while (orders.some((order) => order.number === number))
  return number
}

export default function App() {
  const [view, setView] = useState('home')
  const [cartItems, setCartItems] = useState(loadStoredCart)
  const [user, setUser] = useState(loadStoredUser)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState(null)
  const [orders, setOrders] = useState([])
  const [lastOrder, setLastOrder] = useState(null)
  const [toast, setToast] = useState(null)

  const pendingAnchorRef = useRef(null)
  const toastIdRef = useRef(0)
  const initialViewRef = useRef(true)

  const lines = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = findProduct(item.id)
          if (!product) return null
          return {
            ...product,
            qty: item.qty,
            lineTotal: product.price * item.qty,
          }
        })
        .filter(Boolean),
    [cartItems],
  )

  const subtotal = useMemo(
    () => lines.reduce((sum, line) => sum + line.lineTotal, 0),
    [lines],
  )
  const cartCount = useMemo(
    () => lines.reduce((sum, line) => sum + line.qty, 0),
    [lines],
  )
  const drawerShipping = shippingFor(subtotal)
  const drawerTotal = subtotal + drawerShipping

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cartItems))
    } catch {
      /* keep working in memory */
    }
  }, [cartItems])

  useEffect(() => {
    try {
      if (user) {
        window.localStorage.setItem(
          USER_KEY,
          JSON.stringify({ name: user.name, email: user.email }),
        )
      } else {
        window.localStorage.removeItem(USER_KEY)
      }
    } catch {
      /* keep working in memory */
    }
  }, [user])

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    if (view === 'home') {
      const anchor = pendingAnchorRef.current
      pendingAnchorRef.current = null
      if (anchor === '#top') {
        window.scrollTo({ top: 0, behavior: 'auto' })
      } else if (anchor) {
        document
          .querySelector(anchor)
          ?.scrollIntoView({ behavior: 'auto', block: 'start' })
      } else {
        window.scrollTo(0, 0)
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [view])

  useEffect(() => {
    if (initialViewRef.current) {
      initialViewRef.current = false
      return undefined
    }
    if (view === 'home') return undefined

    const frame = window.requestAnimationFrame(() => {
      const heading = document.querySelector('#main h1')
      if (heading) {
        heading.setAttribute('tabindex', '-1')
        heading.focus({ preventScroll: true })
      }
    })
    return () => window.cancelAnimationFrame(frame)
  }, [view])

  function notify(text) {
    toastIdRef.current += 1
    setToast({ id: toastIdRef.current, text })
  }

  function handleAnchor(event, href) {
    if (!href || !href.startsWith('#')) return
    if (event) event.preventDefault()
    setDrawerOpen(false)

    if (view === 'home') {
      const behavior = prefersReducedMotion() ? 'auto' : 'smooth'
      if (href === '#top') {
        window.scrollTo({ top: 0, behavior })
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior, block: 'start' })
      }
      return
    }

    pendingAnchorRef.current = href
    setView('home')
  }

  function openCheckout() {
    setDrawerOpen(false)
    if (lines.length === 0) {
      notify('Your cart is empty — add a piece from Batch 214 first.')
      handleAnchor(null, '#shop')
      return
    }
    setView('checkout')
  }

  function updateQty(id, nextQty) {
    const product = findProduct(id)
    if (!product) return
    const next = Math.max(1, Math.min(product.stock, nextQty))
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: next } : item)),
    )
  }

  function removeFromCart(id) {
    const updated = cartItems.filter((item) => item.id !== id)
    setCartItems(updated)
    if (view === 'checkout' && updated.length === 0) {
      pendingAnchorRef.current = '#shop'
      setView('home')
      notify('Your cart is empty — add a piece from Batch 214 first.')
    }
  }

  function addToCart(product, qty) {
    const existing = cartItems.find((item) => item.id === product.id)
    const current = existing ? existing.qty : 0
    const add = Math.min(qty, Math.max(0, product.stock - current))
    if (add <= 0) return

    setCartItems((prev) => {
      const found = prev.find((item) => item.id === product.id)
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + add } : item,
        )
      }
      return [...prev, { id: product.id, qty: add }]
    })
    setActiveProduct(null)
    notify(`Added to cart — ${product.name} ×${add}.`)
  }

  function placeOrder(details) {
    const shipping =
      details.delivery === 'pickup' ? 0 : shippingFor(subtotal)
    const total = subtotal + shipping
    const order = {
      number: makeOrderNumber(orders),
      placedAt: new Date().toISOString(),
      items: lines.map((line) => ({
        id: line.id,
        name: line.name,
        glazeName: line.glazeName,
        spec: line.spec,
        qty: line.qty,
        price: line.price,
        lineTotal: line.lineTotal,
      })),
      subtotal,
      shipping,
      total,
      delivery: details.delivery,
      payment: details.payment,
      customer: {
        name: details.name,
        email: details.email,
        street: details.street,
        city: details.city,
        postcode: details.postcode,
      },
    }
    setOrders((prev) => [order, ...prev])
    setLastOrder(order)
    setCartItems([])
    setDrawerOpen(false)
    setActiveProduct(null)
    setView('confirmation')
  }

  function handleSignOut() {
    setUser(null)
    setView('home')
    setDrawerOpen(false)
    notify('Signed out.')
  }

  function handleAuthSuccess(nextUser) {
    setUser(nextUser)
    setView('account')
    const firstName = nextUser.name.trim().split(/\s+/)[0]
    notify(`Signed in as ${firstName}.`)
  }

  const firstName = user ? user.name.trim().split(/\s+/)[0] : ''
  const activeInCart = activeProduct
    ? cartItems.find((item) => item.id === activeProduct.id)?.qty || 0
    : 0

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <div className="wrap site-header__inner">
          <a className="wordmark"
            href="#top"
            onClick={(event) => handleAnchor(event, '#top')}
            aria-label="Terra Kiln, back to top"
          >
            Terra Kiln
          </a>

          <nav className="primary-nav" aria-label="Primary">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleAnchor(event, item.href)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-tools">
            {user ? (
              <>
                <button
                  type="button"
                  className="header-link header-greeting"
                  onClick={() => setView('account')}
                >
                  Hi, {firstName}
                </button>
                <button
                  type="button"
                  className="header-link header-signout"
                  onClick={handleSignOut}
                >
                  Sign out
                </button>
              </>
            ) : (
              <button
                type="button"
                className="header-link"


                onClick={() => setView('login')}
                aria-label="Account, sign in"
              >
                Account
              </button>
            )}
            <button
              type="button"
              className="header-cart"
              onClick={() => setDrawerOpen(true)}
              aria-haspopup="dialog"
              aria-controls={drawerOpen ? 'cart-drawer' : undefined}
              aria-expanded={drawerOpen}
            >
              Cart{' '}
              <span
                className="header-cart__count"
                aria-live="polite"
                aria-atomic="true"
              >
                ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {view === 'home' && <Home onOpenProduct={setActiveProduct} />}

        {view === 'checkout' && lines.length > 0 && (
          <Checkout
            lines={lines}
            subtotal={subtotal}
            user={user}
            onBack={() => handleAnchor(null, '#shop')}
            onSubmit={placeOrder}
          />
        )}

        {(view === 'login' || view === 'register') && (
          <Auth
            key={view}
            mode={view}
            onSwitch={(nextMode) => setView(nextMode)}
            onBack={() => handleAnchor(null, '#shop')}
            onSuccess={handleAuthSuccess}
          />
        )}

        {view === 'account' &&
          (user ? (
            <Account
              user={user}
              orders={orders}
              onShop={() => handleAnchor(null, '#shop')}
              onSignOut={handleSignOut}
            />
          ) : (
            <Auth
              key="login-required"
              mode="login"
              onSwitch={(nextMode) => setView(nextMode)}
              onBack={() => handleAnchor(null, '#shop')}
              onSuccess={handleAuthSuccess}
            />
          ))}

        {view === 'confirmation' && lastOrder && (
          <Confirmation
            order={lastOrder}
            user={user}
            onShop={() => handleAnchor(null, '#shop')}
            onAccount={() => setView('account')}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="wrap">
          <div className="site-footer__grid">
            <div className="site-footer__brand">
              <a
                className="wordmark wordmark--footer"
                href="#top"
                onClick={(event) => handleAnchor(event, '#top')}
              >
                Terra Kiln
              </a>
              <p>
                Wheel-thrown stoneware in small batches. Thrown in Warsaw on
                Tuesdays, fired on Fridays, unloaded on Saturday morning.
              </p>
            </div>

            <nav className="site-footer__nav" aria-label="Shop">
              <p className="site-footer__title">Shop</p>
              <ul>
                <li>
                  <a
                    className="footer-link"
                    href="#shop"
                    onClick={(event) => handleAnchor(event, '#shop')}
                  >
                    Batch 214
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#shop"
                    onClick={(event) => handleAnchor(event, '#shop')}
                  >
                    Mugs and cups
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#shop"
                    onClick={(event) => handleAnchor(event, '#shop')}
                  >
                    Bowls and plates
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#shop"
                    onClick={(event) => handleAnchor(event, '#shop')}
                  >
                    Vases and planters
                  </a>
                </li>
              </ul>
            </nav>

            <nav className="site-footer__nav" aria-label="Studio">
              <p className="site-footer__title">Studio</p>
              <ul>
                <li>
                  <a
                    className="footer-link"
                    href="#batches"
                    onClick={(event) => handleAnchor(event, '#batches')}
                  >
                    How a batch is made
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#studio"
                    onClick={(event) => handleAnchor(event, '#studio')}
                  >
                    Studio note
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#studio"
                    onClick={(event) => handleAnchor(event, '#studio')}
                  >
                    Firing schedule
                  </a>
                </li>
                <li>
                  <a
                    className="footer-link"
                    href="#journal"
                    onClick={(event) => handleAnchor(event, '#journal')}
                  >
                    Journal
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="site-footer__base">
            <p>Warsaw, Poland. One wheel, one kiln.</p>
            <p className="site-footer__demo">
              Demo storefront: batch details, stock and prices in PLN are
              example data for this build. No orders or payments are taken.
            </p>
          </div>
        </div>
      </footer>

      {drawerOpen && (
        <CartDrawer
          lines={lines}
          subtotal={subtotal}
          shipping={drawerShipping}
          total={drawerTotal}
          onClose={() => setDrawerOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onCheckout={openCheckout}
          onBrowse={() => {
            setDrawerOpen(false)
            handleAnchor(null, '#shop')
          }}
        />
      )}

      {activeProduct && (
        <ProductDialog
          key={activeProduct.id}
          product={activeProduct}
          inCartQty={activeInCart}
          onClose={() => setActiveProduct(null)}
          onAdd={(qty) => addToCart(activeProduct, qty)}
        />
      )}

      <div
        className="toast-region"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {toast && (
          <div className="toast" key={toast.id}>
            {toast.text}
          </div>
        )}
      </div>
    </>
  )
}
