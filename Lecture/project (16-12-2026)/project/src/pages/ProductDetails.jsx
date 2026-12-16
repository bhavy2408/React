import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import products from '../Data/Productsdata'

const reviews = [
  { name: 'Samantha D.', text: 'Absolutely love this design! The quality is great and it fits perfectly. I’ve already received so many compliments.' },
  { name: 'Alex M.', text: 'The fabric feels really comfortable and the graphic looks even better in person. Great value for the price.' },
  { name: 'Ethan H.', text: 'I’ve been looking for something this simple and stylish for a while. The fit is just right and delivery was quick.' },
  { name: 'Olivia P.', text: 'A really versatile piece that goes with almost everything. The material feels durable and soft.' },
  { name: 'Liam K.', text: 'This shirt quickly became one of my favorites. It’s comfortable, well made, and looks exactly like the photos.' },
  { name: 'Ava R.', text: 'The print is subtle but stylish, and the fabric is lightweight. I would happily recommend this.' },
]

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(item => item.id === Number(id))
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState('Olive')
  const [selectedSize, setSelectedSize] = useState('Large')
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('reviews')
  const [added, setAdded] = useState(false)
  const [showAllReviews, setShowAllReviews] = useState(false)

  if (!product) {
    return (
      <main className="mx-auto max-w-6xl px-5 py-16 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Link to="/products" className="mt-5 inline-flex rounded-full bg-black px-6 py-3 text-sm text-white">Browse products</Link>
      </main>
    )
  }

  const imageOptions = [product.image, ...product.images.slice(1)]
  const related = products.filter(item => item.id !== product.id && item.category === product.category).slice(0, 4)
  const shownReviews = showAllReviews ? [...reviews, ...reviews.slice(0, 2)] : reviews

  return (
    <main className="mx-auto max-w-6xl px-4 pb-14 pt-5 sm:px-6 lg:px-8">
      <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-gray-400 sm:mb-7">
        <Link to="/" className="hover:text-black">Home</Link><span>›</span>
        <Link to="/products" className="hover:text-black">Shop</Link><span>›</span>
        <Link to="/products" className="hover:text-black">{product.category}</Link><span>›</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <section className="grid gap-6 md:grid-cols-2 md:gap-8 lg:gap-10">
        <div className="grid grid-cols-[76px_1fr] gap-3 sm:grid-cols-[100px_1fr] sm:gap-4">
          <div className="flex flex-col gap-3">
            {imageOptions.map((image, index) => (
              <button key={`${image}-${index}`} type="button" onClick={() => setSelectedImage(index)} aria-label={`View product image ${index + 1}`} className={`aspect-square overflow-hidden rounded-xl bg-gray-100 ${selectedImage === index ? 'ring-2 ring-black ring-offset-2' : ''}`}>
                <img src={image} alt={`${product.name} view ${index + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
            <img src={imageOptions[selectedImage]} alt={product.name} className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-2xl font-black uppercase leading-tight tracking-tight sm:text-3xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="tracking-wide text-amber-400" aria-label={`${product.rating} out of 5 stars`}>★★★★★</span>
            <span className="text-gray-500">{product.rating}/5</span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-2xl font-bold">${product.price}</span>
            <span className="text-lg text-gray-400 line-through">${product.oldPrice}</span>
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-500">-{product.discount}%</span>
          </div>
          <p className="mt-4 border-b border-gray-200 pb-5 text-sm leading-6 text-gray-500">{product.description} Crafted from a soft and durable fabric, it’s perfect for everyday wear and easy to pair with your favorite pieces.</p>

          <div className="border-b border-gray-200 py-4">
            <p className="mb-3 text-sm text-gray-500">Select Colors</p>
            <div className="flex gap-3">
              {product.colors.map((color, index) => (
                <button key={color} type="button" onClick={() => setSelectedColor(color)} aria-label={`Select ${color}`} aria-pressed={selectedColor === color} className={`flex h-8 w-8 items-center justify-center rounded-full border border-black/10 ${selectedColor === color ? 'ring-2 ring-black ring-offset-2' : ''}`} style={{ backgroundColor: ['#514d36', '#171717', '#f0f0f0', '#243a5a'][index % 4] }}>
                  {selectedColor === color && <span className={`text-xs ${color === 'White' ? 'text-black' : 'text-white'}`}>✓</span>}
                </button>
              ))}
            </div>
          </div>

          <div className="border-b border-gray-200 py-4">
            <p className="mb-3 text-sm text-gray-500">Choose Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(size => (
                <button key={size} type="button" onClick={() => setSelectedSize(size)} aria-pressed={selectedSize === size} className={`rounded-full px-4 py-2 text-xs transition ${selectedSize === size ? 'bg-black text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>{size}</button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <div className="flex items-center gap-4 rounded-full bg-gray-100 px-4">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(current => Math.max(1, current - 1))} className="text-lg">−</button>
              <span className="min-w-3 text-center text-sm">{quantity}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(current => current + 1)} className="text-lg">+</button>
            </div>
            <button type="button" onClick={() => { setAdded(true); window.setTimeout(() => setAdded(false), 2200) }} className="flex-1 rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-gray-800">{added ? 'Added to Cart ✓' : 'Add to Cart'}</button>
          </div>
          {added && <p role="status" className="mt-2 text-center text-xs text-green-700">{quantity} × {product.name} ({selectedSize}, {selectedColor}) added to your cart.</p>}
        </div>
      </section>

      <section className="mt-10 sm:mt-14">
        <div role="tablist" aria-label="Product information" className="grid grid-cols-3 border-b border-gray-200">
          {[
            ['details', 'Product Details'],
            ['reviews', 'Rating & Reviews'],
            ['faqs', 'FAQs'],
          ].map(([tab, label]) => (
            <button key={tab} id={`${tab}-tab`} role="tab" aria-selected={activeTab === tab} aria-controls={`${tab}-panel`} type="button" onClick={() => setActiveTab(tab)} className={`border-b-2 px-2 py-3 text-xs sm:text-sm ${activeTab === tab ? 'border-black font-semibold text-black' : 'border-transparent text-gray-500 hover:text-black'}`}>{label}</button>
          ))}
        </div>

        {activeTab === 'reviews' && (
          <div id="reviews-panel" role="tabpanel" aria-labelledby="reviews-tab" className="pt-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold">All Reviews <span className="text-sm font-normal text-gray-400">({product.reviews})</span></h2>
              <div className="flex items-center gap-2">
                <button type="button" aria-label="Review filters" className="grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-sm">☷</button>
                <select aria-label="Sort reviews" className="h-9 rounded-full bg-gray-100 px-3 text-xs outline-none"><option>Latest</option><option>Highest rated</option></select>
                <button type="button" onClick={() => navigate('/login')} className="h-9 rounded-full bg-black px-4 text-xs font-medium text-white hover:bg-gray-800">Write a Review</button>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {shownReviews.map((review, index) => (
                <article key={`${review.name}-${index}`} className="rounded-2xl border border-gray-200 p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm tracking-wide text-amber-400">★★★★★</span>
                    <button type="button" aria-label="More review options" className="text-gray-400">···</button>
                  </div>
                  <h3 className="mt-2 flex items-center gap-1.5 text-sm font-bold">{review.name}<span className="grid h-4 w-4 place-items-center rounded-full bg-green-600 text-[10px] text-white">✓</span></h3>
                  <p className="mt-2 text-xs leading-5 text-gray-500">“{review.text}”</p>
                  <p className="mt-3 text-[10px] text-gray-400">Posted on August 14, 2023</p>
                </article>
              ))}
            </div>
            <div className="mt-5 text-center">
              <button type="button" onClick={() => setShowAllReviews(value => !value)} className="rounded-full border border-gray-200 px-5 py-2.5 text-xs font-medium hover:bg-gray-50">{showAllReviews ? 'Show Fewer Reviews' : 'Load More Reviews'}</button>
            </div>
          </div>
        )}

        {activeTab === 'details' && <div id="details-panel" role="tabpanel" aria-labelledby="details-tab" className="py-6 text-sm leading-6 text-gray-500">{product.description} Made with comfort and everyday versatility in mind. Available in {product.colors.join(', ')} and sizes {product.sizes.join(', ')}.</div>}
        {activeTab === 'faqs' && <div id="faqs-panel" role="tabpanel" aria-labelledby="faqs-tab" className="space-y-4 py-6 text-sm"><details className="rounded-xl border border-gray-200 p-4"><summary className="cursor-pointer font-semibold">What is the fit like?</summary><p className="mt-3 text-gray-500">This style has a comfortable everyday fit. Check the size options above to choose yours.</p></details><details className="rounded-xl border border-gray-200 p-4"><summary className="cursor-pointer font-semibold">How should I care for this item?</summary><p className="mt-3 text-gray-500">Follow the care instructions on the garment label to keep it looking its best.</p></details></div>}
      </section>

      {related.length > 0 && (
        <section className="mt-12 sm:mt-16">
          <h2 className="mb-6 text-center text-2xl font-black uppercase tracking-tight sm:text-3xl">You Might Also Like</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {related.map(item => (
              <Link key={item.id} to={`/products/${item.id}`} onClick={() => { setSelectedImage(0); setActiveTab('reviews'); window.scrollTo({ top: 0, behavior: 'smooth' }) }} className="group min-w-0">
                <div className="aspect-[4/4.5] overflow-hidden rounded-xl bg-gray-100"><img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /></div>
                <h3 className="mt-2 truncate text-xs font-semibold sm:text-sm">{item.name}</h3>
                <p className="mt-1 text-[10px] text-amber-400">★★★★★ <span className="text-gray-400">{item.rating}/5</span></p>
                <p className="mt-1 text-sm font-bold">${item.price} <span className="ml-1 text-xs font-normal text-gray-400 line-through">${item.oldPrice}</span></p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

export default ProductDetails
