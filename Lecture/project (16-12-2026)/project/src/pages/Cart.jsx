import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const initialItems = []

function Cart() {
  const [items, setItems] = useState(initialItems)
  const [promo, setPromo] = useState('')
  const [discount, setDiscount] = useState(113)
  const [promoMessage, setPromoMessage] = useState('')

  const subtotal = useMemo(
    () => items.reduce((total, item) => total + item.price * item.quantity, 0),
    [items],
  )
  const delivery = items.length ? 15 : 0
  const total = subtotal - Math.min(discount, subtotal) + delivery

  const changeQuantity = (id, amount) => {
    setItems(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter(item => item.quantity > 0),
    )
  }

  const applyPromo = event => {
    event.preventDefault()
    if (!promo.trim()) {
      setPromoMessage('Enter a promo code to apply it.')
      return
    }
    setDiscount(0)
    setPromoMessage('Promo code applied.')
  }

  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 pb-12 pt-5 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-gray-400">
        <Link to="/" className="hover:text-black">Home</Link>
        <span aria-hidden="true">›</span>
        <span className="text-black">Cart</span>
      </nav>

      <h1 className="mb-5 text-3xl font-black uppercase tracking-tight sm:mb-7 sm:text-4xl">Your Cart</h1>

      {items.length ? (
        <div className="grid items-start gap-5 lg:grid-cols-[1.35fr_0.9fr] lg:gap-6">
          <section aria-label="Cart items" className="rounded-2xl border border-gray-200 p-3 sm:p-5">
            <ul className="divide-y divide-gray-200">
              {items.map(item => (
                <li key={item.id} className="flex gap-3 py-4 first:pt-0 last:pb-0 sm:gap-4">
                  <img src={item.image} alt={item.name} className="h-24 w-20 shrink-0 rounded-xl bg-gray-100 object-cover sm:h-28 sm:w-24" />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold sm:text-base">{item.name}</h2>
                        <p className="mt-1 text-xs text-gray-500">Size: <span className="text-gray-700">{item.size}</span></p>
                        <p className="mt-0.5 text-xs text-gray-500">Color: <span className="text-gray-700">{item.color}</span></p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => setItems(current => current.filter(row => row.id !== item.id))}
                        className="shrink-0 rounded p-1 text-red-500 hover:bg-red-50"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                          <path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3" />
                        </svg>
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="text-base font-bold sm:text-lg">${item.price}</p>
                      <div className="flex items-center gap-3 rounded-full bg-gray-100 px-3 py-1 text-sm">
                        <button type="button" aria-label={`Decrease ${item.name} quantity`} onClick={() => changeQuantity(item.id, -1)} className="font-medium hover:text-gray-500">−</button>
                        <span className="min-w-3 text-center text-xs">{item.quantity}</span>
                        <button type="button" aria-label={`Increase ${item.name} quantity`} onClick={() => changeQuantity(item.id, 1)} className="font-medium hover:text-gray-500">+</button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="summary-heading" className="rounded-2xl border border-gray-200 p-4 sm:p-5">
            <h2 id="summary-heading" className="mb-4 text-lg font-bold">Order Summary</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-gray-500">Subtotal</dt><dd className="font-semibold">${subtotal}</dd></div>
              <div className="flex justify-between"><dt className="text-gray-500">Discount (-20%)</dt><dd className="font-semibold text-red-500">-${Math.min(discount, subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-gray-500">Delivery Fee</dt><dd className="font-semibold">${delivery}</dd></div>
              <div className="border-t border-gray-200 pt-3 flex justify-between text-base"><dt className="font-medium">Total</dt><dd className="font-bold">${total}</dd></div>
            </dl>

            <form onSubmit={applyPromo} className="mt-4 flex gap-2">
              <label className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-gray-100 px-3 py-2.5 text-gray-400">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="m20.6 13.4-7.9 7.9a2 2 0 0 1-2.8 0L2 13.4V3h10.4l8.2 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="8" r="1"/></svg>
                <span className="sr-only">Promo code</span>
                <input value={promo} onChange={event => setPromo(event.target.value)} placeholder="Add promo code" className="min-w-0 w-full bg-transparent text-xs text-black outline-none placeholder:text-gray-400" />
              </label>
              <button type="submit" className="rounded-full bg-black px-5 py-2.5 text-xs font-medium text-white transition hover:bg-gray-800">Apply</button>
            </form>
            {promoMessage && <p role="status" className="mt-2 text-xs text-gray-500">{promoMessage}</p>}

            <button type="button" className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-black px-5 py-3 text-xs font-medium text-white transition hover:bg-gray-800">
              Go to Checkout
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </button>
          </section>
        </div>
      ) : (
        <section className="rounded-2xl border border-gray-200 px-5 py-14 text-center">
          <h2 className="text-xl font-bold">Your cart is empty</h2>
          <p className="mt-2 text-sm text-gray-500">Looks like you haven’t added anything yet.</p>
          <Link to="/products" className="mt-5 inline-flex rounded-full bg-black px-6 py-3 text-sm font-medium text-white hover:bg-gray-800">Continue Shopping</Link>
        </section>
      )}
    </main>
  )
}

export default Cart
