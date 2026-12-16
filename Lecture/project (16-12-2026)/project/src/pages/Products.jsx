import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { selectProducts } from '../features/ProductSlice'

const Products = () => {
  const navigate = useNavigate()
  const products = useSelector(selectProducts)

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')
  const [maxPrice, setMaxPrice] = useState(3000)
  const [sortBy, setSortBy] = useState('popular')
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)

  const productsPerPage = 9

  // Categories
  const categories = [
    'All',
    'T-Shirts',
    'Jeans',
    'Shirts',
    'Hoodies',
    'Pants',
    'Shoes',
    'Accessories',
    'Dresses'
  ]

  // Colors
  const colors = [
    { name: 'Black', code: '#171717' },
    { name: 'White', code: '#eeeeee' },
    { name: 'Olive', code: '#59623b' },
    { name: 'Navy', code: '#172e57' },
    { name: 'Red', code: '#dc2626' },
    { name: 'Blue', code: '#2563eb' },
    { name: 'Yellow', code: '#eab308' },
    { name: 'Green', code: '#16a34a' }
  ]

  const sizes = ['Small', 'Medium', 'Large', 'X-Large']

  // Filter Products
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Category Filter
    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory)
    }

    // Price Filter
    result = result.filter(product => product.price <= maxPrice)

    // Color Filter
    if (selectedColor) {
      result = result.filter(product => product.colors?.includes(selectedColor))
    }

    // Size Filter
    if (selectedSize) {
      result = result.filter(product => product.sizes?.includes(selectedSize))
    }

    // Sorting
    if (sortBy === 'low') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sortBy === 'high') {
      result.sort((a, b) => b.price - a.price)
    }

    if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating)
    }

    return result
  }, [selectedCategory, selectedColor, selectedSize, maxPrice, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

  const startIndex = (currentPage - 1) * productsPerPage

  const displayedProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  )

  // Reset Filters
  const resetFilters = () => {
    setSelectedCategory('All')
    setSelectedColor('')
    setSelectedSize('')
    setMaxPrice(3000)
    setSortBy('popular')
    setCurrentPage(1)
  }

  // Change Page
  const changePage = page => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
    <div className='bg-white min-h-screen'>
      <main className='px-5 md:px-10 lg:px-16 py-8 max-w-[1600px] mx-auto'>
        {/* Breadcrumb */}
        <div className='text-sm text-gray-400 mb-8'>
          Home <span className='mx-2'>›</span>
          Shop <span className='mx-2'>›</span>
          <span className='text-black'>Casual</span>
        </div>

        {/* Mobile Filter Button */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className='lg:hidden w-full bg-black text-white rounded-full py-3 mb-6'
        >
          {showFilters ? 'Close Filters ✕' : '☰ Show Filters'}
        </button>

        {/* Main Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8'>
          {/* LEFT SIDEBAR */}
          <aside
            className={`border border-gray-200 rounded-2xl p-5 h-fit ${
              showFilters ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className='flex items-center justify-between mb-6'>
              <h2 className='text-xl font-bold'>Filters</h2>

              <button
                onClick={resetFilters}
                className='text-xs text-gray-500 hover:text-black underline'
              >
                Reset
              </button>
            </div>

            <hr className='mb-5' />

            {/* Categories */}
            <div className='mb-7'>
              <h3 className='font-semibold mb-4'>Categories</h3>

              <div className='space-y-3'>
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => {
                      setSelectedCategory(category)
                      setCurrentPage(1)
                    }}
                    className={`w-full flex justify-between text-sm ${
                      selectedCategory === category
                        ? 'text-black font-bold'
                        : 'text-gray-500 hover:text-black'
                    }`}
                  >
                    {category}
                    <span>›</span>
                  </button>
                ))}
              </div>
            </div>

            <hr className='mb-5' />

            {/* Price */}
            <div className='mb-7'>
              <h3 className='font-semibold mb-4'>Price</h3>

              <input
                type='range'
                min='0'
                max='3000'
                step='50'
                value={maxPrice}
                onChange={e => {
                  setMaxPrice(Number(e.target.value))
                  setCurrentPage(1)
                }}
                className='w-full accent-black cursor-pointer'
              />

              <div className='flex justify-between text-sm mt-3'>
                <span>$0</span>
                <span className='font-semibold'>${maxPrice}</span>
              </div>
            </div>

            <hr className='mb-5' />

            {/* Colors */}
            <div className='mb-7'>
              <h3 className='font-semibold mb-4'>Colors</h3>

              <div className='flex flex-wrap gap-3'>
                {colors.map(color => (
                  <button
                    key={color.name}
                    title={color.name}
                    onClick={() => {
                      setSelectedColor(
                        selectedColor === color.name ? '' : color.name
                      )
                      setCurrentPage(1)
                    }}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      selectedColor === color.name
                        ? 'border-black'
                        : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color.code }}
                  >
                    {selectedColor === color.name && (
                      <span className='text-white text-sm'>✓</span>
                    )}
                  </button>
                ))}
              </div>

              {selectedColor && (
                <p className='text-xs text-gray-500 mt-3'>
                  Selected: {selectedColor}
                </p>
              )}
            </div>

            <hr className='mb-5' />

            {/* Sizes */}
            <div className='mb-7'>
              <h3 className='font-semibold mb-4'>Size</h3>

              <div className='grid grid-cols-2 gap-2'>
                {sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => {
                      setSelectedSize(selectedSize === size ? '' : size)
                      setCurrentPage(1)
                    }}
                    className={`py-3 rounded-full text-xs ${
                      selectedSize === size
                        ? 'bg-black text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={resetFilters}
              className='w-full bg-black text-white py-4 rounded-full text-sm font-semibold hover:bg-gray-800 transition'
            >
              Apply Filters
            </button>
          </aside>

          {/* RIGHT PRODUCT SECTION */}
          <section>
            {/* Heading and Sorting */}
            <div className='flex flex-wrap items-center justify-between gap-4 mb-7'>
              <div>
                <h1 className='text-3xl md:text-4xl font-extrabold'>
                  {selectedCategory === 'All' ? 'Casual' : selectedCategory}
                </h1>

                <p className='text-sm text-gray-400 mt-2'>
                  Showing {filteredProducts.length} products
                </p>
              </div>

              {/* Sorting */}
              <div className='flex items-center gap-2'>
                <span className='text-xs text-gray-500 hidden sm:block'>
                  Sort by:
                </span>

                <select
                  value={sortBy}
                  onChange={e => {
                    setSortBy(e.target.value)
                    setCurrentPage(1)
                  }}
                  className='bg-gray-100 rounded-full px-4 py-3 text-xs outline-none cursor-pointer'
                >
                  <option value='popular'>Most Popular</option>
                  <option value='low'>Price: Low to High</option>
                  <option value='high'>Price: High to Low</option>
                  <option value='rating'>Top Rated</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {displayedProducts.length > 0 ? (
              <div className='grid grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-x-4 md:gap-x-6 gap-y-10'>
                {displayedProducts.map(product => (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/products/${product.id}`)}
                    className='group cursor-pointer'
                  >
                    {/* Image */}
                    <div className='relative bg-gray-100 rounded-xl overflow-hidden aspect-[4/5]'>
                      <img
                        src={product.image}
                        alt={product.name}
                        className='w-full h-full object-cover transition duration-500 group-hover:scale-105'
                      />

                      {/* Discount */}
                      {product.discount > 0 && (
                        <span className='absolute top-3 left-3 bg-white text-red-500 text-xs px-3 py-1 rounded-full'>
                          -{product.discount}%
                        </span>
                      )}

                      {/* Wishlist Icon */}
                      <button
                        onClick={e => {
                          e.stopPropagation()
                          alert(`${product.name} selected for wishlist`)
                        }}
                        aria-label='Add to wishlist'
                        className='absolute top-3 right-3 bg-white w-9 h-9 rounded-full text-xl hover:bg-black hover:text-white transition'
                      >
                        ♡
                      </button>
                    </div>

                    {/* Product Information */}
                    <div className='pt-4'>
                      <h3 className='font-bold text-sm md:text-base truncate'>
                        {product.name}
                      </h3>

                      {/* Rating */}
                      <div className='flex items-center gap-2 mt-2'>
                        <span className='text-yellow-400 text-sm'>★★★★★</span>

                        <span className='text-xs text-gray-500'>
                          {product.rating}/5
                        </span>
                      </div>

                      {/* Price */}
                      <div className='flex items-center flex-wrap gap-2 mt-2'>
                        <span className='font-bold text-lg'>
                          ${product.price}
                        </span>

                        <span className='text-gray-400 line-through text-sm'>
                          ${product.oldPrice}
                        </span>

                        <span className='text-red-500 bg-red-50 px-2 py-1 rounded-full text-[10px]'>
                          -{product.discount}%
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* No Products */
              <div className='text-center py-24'>
                <h2 className='text-2xl font-bold'>No Products Found</h2>

                <p className='text-gray-500 mt-3'>Try changing your filters.</p>

                <button
                  onClick={resetFilters}
                  className='bg-black text-white px-8 py-3 rounded-full mt-6'
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className='flex items-center justify-between border-t border-gray-200 mt-12 pt-6'>
                <button
                  disabled={currentPage === 1}
                  onClick={() => changePage(currentPage - 1)}
                  className='border rounded-full px-5 py-3 text-sm disabled:opacity-30'
                >
                  ← Previous
                </button>

                <div className='flex items-center gap-2'>
                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map(page => (
                    <button
                      key={page}
                      onClick={() => changePage(page)}
                      className={`w-9 h-9 rounded-full text-sm ${
                        currentPage === page
                          ? 'bg-black text-white'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => changePage(currentPage + 1)}
                  className='border rounded-full px-5 py-3 text-sm disabled:opacity-30'
                >
                  Next →
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
            
    
   </>
  )
}


export default Products
