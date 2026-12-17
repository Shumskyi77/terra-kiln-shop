import { useMemo, useState } from 'react'
import { BATCH, CATEGORIES, GLAZES, PRODUCTS, formatPrice } from '../data/products.js'

const SORT_OPTIONS = [
  { value: 'kiln', label: 'Kiln order' },
  { value: 'price-asc', label: 'Price, low to high' },
  { value: 'price-desc', label: 'Price, high to low' },
  { value: 'name', label: 'Name, A–Z' },
]

const CATEGORY_COUNTS = Object.fromEntries(
  CATEGORIES.map((item) => [
    item.id,
    item.id === 'all'
      ? PRODUCTS.length
      : PRODUCTS.filter((product) => product.category === item.id).length,
  ]),
)

const GLAZE_COUNTS = Object.fromEntries([
  ['all', PRODUCTS.length],
  ...GLAZES.map((item) => [
    item.id,
    PRODUCTS.filter((product) => product.glaze === item.id).length,
  ]),
])

export default function Catalogue({ onOpenProduct }) {
  const [category, setCategory] = useState('all')
  const [glaze, setGlaze] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('kiln')

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()

    const filtered = PRODUCTS.filter((product) => {
      if (category !== 'all' && product.category !== category) return false
      if (glaze !== 'all' && product.glaze !== glaze) return false
      if (!needle) return true

      const haystack = [
        product.name,
        product.glazeName,
        product.categoryLabel,
        product.batch,
        product.spec,
        product.description,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(needle)
    })

    if (sort === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price)
    }
    if (sort === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price)
    }
    if (sort === 'name') {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
    }
    return filtered
  }, [category, glaze, query, sort])

  const hasActiveFilters =
    category !== 'all' || glaze !== 'all' || query.trim() !== ''

  function clearFilters() {
    setCategory('all')
    setGlaze('all')
    setQuery('')
  }

  return (
    <section id="shop" className="catalogue-section" aria-labelledby="catalogue-title">
      <div className="wrap">
        <div className="catalogue__head">
          <h2 id="catalogue-title" className="catalogue__title">
            {BATCH}
          </h2>
          <p className="catalogue__intro">
            Wheel-thrown in November, fired on Friday 11 December and unloaded
            the next morning. Twelve pieces, each one a little different.
          </p>
        </div>

        <div className="catalogue__layout">
          <aside className="catalogue-index" aria-label="Catalogue filters">
            <div className="index-group index-group--search">
              <label className="index-heading" htmlFor="catalogue-search">
                Search
              </label>
              <input
                id="catalogue-search"
                className="index-input"
                type="search"
                placeholder="Mug, moss crawl, Batch 214…"
                autoComplete="off"
                spellCheck={false}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <div className="index-group index-group--category">
              <h3 className="index-heading" id="category-heading">
                Category
              </h3>
              <ul className="filter-list" aria-labelledby="category-heading">
                {CATEGORIES.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="filter-btn"
                      aria-pressed={category === item.id}
                      onClick={() => setCategory(item.id)}
                    >
                      <span className="filter-btn__label">{item.label}</span>
                      <span className="filter-count">
                        {CATEGORY_COUNTS[item.id]}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="index-group index-group--glaze">
              <h3 className="index-heading" id="glaze-heading">
                Glaze
              </h3>
              <ul className="filter-list" aria-labelledby="glaze-heading">
                <li>
                  <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={glaze === 'all'}
                    onClick={() => setGlaze('all')}
                  >
                    <span className="glaze-dot glaze-dot--all" aria-hidden="true" />
                    <span className="filter-btn__label">All glazes</span>
                    <span className="filter-count">{GLAZE_COUNTS.all}</span>
                  </button>
                </li>
                {GLAZES.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="filter-btn"
                      aria-pressed={glaze === item.id}
                      onClick={() => setGlaze(item.id)}
                    >
                      <span
                        className={`glaze-dot glaze-dot--${item.id}`}
                        aria-hidden="true"
                      />
                      <span className="filter-btn__label">{item.label}</span>
                      <span className="filter-count">{GLAZE_COUNTS[item.id]}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="index-foot">
              <div className="index-group index-group--sort">
                <label className="index-heading" htmlFor="catalogue-sort">
                  Sort
                </label>
                <div className="select-wrap">
                  <select
                    id="catalogue-sort"
                    className="index-select"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="text-btn index-clear"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              )}
            </div>
          </aside>

          <div className="catalogue__main">
            <div className="catalogue__bar">
              <p
                className="catalogue__count"
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                Showing {visible.length} of {PRODUCTS.length} pieces
              </p>
              <p className="catalogue__hint">
                Open a piece for its batch card. Prices are in PLN.
              </p>
            </div>

            {visible.length > 0 ? (
              <div className="product-grid">
                {visible.map((product, index) => {
                  const variant = index % 4
                  const isWide = variant === 0 || variant === 3
                  const isOffset = variant === 1 || variant === 3
                  const classes = [
                    'product',
                    isWide ? 'product--wide' : 'product--narrow',
                    `product--v${variant}`,
                    isOffset ? 'product--offset' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')

                  return (
                    <article className={classes} key={product.id}>
                      <div className="product__head">
                        <span className="index-label">{product.batch}</span>
                        <span className="product__cat">
                          {product.categoryLabel}
                          {product.stock === 0 ? ' · sold out' : ''}
                        </span>
                      </div>

                      <div className="product__body">
                        <div className="product__stage">
                          <img
                            className="product__photo"
                            src={product.image}
                            alt={`${product.name}, ${product.glazeName} glaze`}
                            width="1024"
                            height="1024"
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <div className="product__info">
                          <h3 className="product__name">{product.name}</h3>
                          <p className="product__glaze">{product.glazeName}</p>
                          <p className="product__spec">{product.spec}</p>
                          <p className="product__price">
                            {formatPrice(product.price)}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="product__hit"
                        onClick={() => onOpenProduct(product)}
                        aria-haspopup="dialog"
                        aria-label={`View ${product.name}, ${product.glazeName}, ${product.spec}, ${formatPrice(product.price)}`}
                      />
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="catalogue-empty" role="status">
                <p className="catalogue-empty__title">
                  Nothing on the shelf matches that.
                </p>
                <p className="catalogue-empty__text">
                  Try a glaze name, a piece type, or a batch number. The whole
                  of Batch 214 is twelve pieces.
                </p>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={clearFilters}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
