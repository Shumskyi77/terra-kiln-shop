# Terra Kiln

A demo storefront for Terra Kiln, a small Warsaw ceramics studio selling
wheel-thrown stoneware in small batches. The home page presents Batch 214 with
product photographs, batch notes and a firing schedule.

## Stack

- Vite
- React
- Plain CSS with custom properties (`src/index.css`)

## Product photography

Each of the twelve products has a square studio photograph, generated with
Gemini and compressed to WebP data URIs in `src/data/images.js` (about 230 KB
total), so the whole storefront ships as plain text with no binary assets.
`src/data/products.js` attaches each photo to its product as the `image`
field; the hero shelf composition, catalogue cards, product dialog and cart
thumbnails all use the same images.

## Features

- Home page: kiln temperature readout, hero photo composition, catalogue with
  working category, glaze, search and sort filters, batch steps, studio notes
  and firing schedule table.
- Product detail dialog: product photograph, description, dimensions, weight,
  glaze, batch, stock, quantity picker and Add to cart. Out-of-stock pieces are
  shown as sold out and cannot be added.
- Cart drawer: persisted in `localStorage` under `terra-kiln-cart`. Line items
  have product thumbnails, quantity controls and remove; subtotal, shipping
  (free over 300 zl, otherwise 19 zl) and total update live.
- Demo checkout: contact and address form with inline validation (Polish
  postcode format `NN-NNN`), courier or studio pickup delivery, mock payment
  choice (card, BLIK, bank transfer), order summary, and a confirmation view
  with a `TK-2026-XXXX` order number.
- Mock account flow: sign in or register with client-side validation,
  show/hide password, signed-in state stored in `localStorage` under
  `terra-kiln-user` (name and email only), and an account view with profile and
  session order history.
- Keyboard and screen-reader support: aria-live cart count and toast, labelled
  controls, inline errors linked with `aria-describedby`, focus-visible styling
  and reduced-motion support. Mobile layouts stack forms and make the
  drawer full width.

## Run

```bash
npm install
npm run dev
npm run build
```

## Demo notes

This is a front-end demo only.

- Authentication is mocked. Any valid-format email and a password of at least
  8 characters will sign in; registration accepts matching passwords. Passwords
  are validated in the browser, never stored and never sent. Only the signed-in
  name and email are kept in `localStorage`.
- Checkout is mocked. No payment is processed, no card or BLIK details are
  collected, and no order is sent anywhere. Submitting the form creates a
  confirmation and clears the cart.
- Product prices are example prices in Polish złoty (PLN); stock and batch
  details are sample data.
- No real customer data, reviews or statistics are included.
