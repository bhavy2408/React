import React from 'react'


function ProductCard () {
  return (
    <>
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
                <span className='font-bold text-lg'>${product.price}</span>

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
    </>
  )
}

export default ProductCard
