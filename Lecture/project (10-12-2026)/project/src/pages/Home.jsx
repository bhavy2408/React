
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import products from "../Data/Productsdata";
import Footer from "../components/Footer"

const Home = () => {

  const navigate = useNavigate();

  // Newsletter State
  const [email, setEmail] = useState("");

  // Product Card
  const ProductCard = ({ product }) => (
    <div
      onClick={() => navigate(`/products/${product.id}`)}
      className="min-w-0 cursor-pointer group"
    >
      <div className="bg-gray-100 rounded-2xl overflow-hidden aspect-[4/5]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      <h3 className="font-bold text-sm md:text-base mt-3 truncate">
        {product.name}
      </h3>

      <div className="flex items-center gap-1 mt-1">
        <span className="text-yellow-400 text-sm">★★★★★</span>
        <span className="text-xs text-gray-500">
          {product.rating}/5
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-2">
        <span className="font-bold">
          ${product.price}
        </span>

        <span className="text-gray-400 line-through text-sm">
          ${product.oldPrice}
        </span>

        <span className="text-red-500 bg-red-50 rounded-full px-2 py-1 text-xs">
          -{product.discount}%
        </span>
      </div>
    </div>
  );

  // Product Section
  const ProductSection = ({ title, items }) => (
    <section className="py-12 md:py-16">

      <h2 className="text-3xl md:text-4xl font-black text-center uppercase mb-9">
        {title}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="text-center mt-9">
        <button
          onClick={() => navigate("/products")}
          className="border border-gray-300 rounded-full px-12 py-3 text-sm font-semibold hover:bg-black hover:text-white transition"
        >
          View All
        </button>
      </div>

    </section>
  );

  // Dress Styles
  const dressStyles = [
    {
      name: "Casual",
      image: "photo-1529139574466-a303027c1d8b"
    },
    {
      name: "Formal",
      image: "photo-1617127365659-c47fa864d8bc"
    },
    {
      name: "Party",
      image: "photo-1566174053879-31528523f8ae"
    },
    {
      name: "Gym",
      image: "photo-1534438327276-14e5300c3a48"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Sarah M.",
      review: "I absolutely love the quality and style of the clothes. The delivery was quick and everything was perfect!"
    },
    {
      name: "Alex K.",
      review: "Great shopping experience! The products look exactly like the pictures. Definitely shopping again."
    },
    {
      name: "James L.",
      review: "Amazing collection and affordable prices. I found exactly what I was looking for."
    }
  ];

  // Newsletter
  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    alert("Thank you for subscribing!");
    setEmail("");
  };

  return (
    <>
    <main className="bg-white text-black">

      {/* HERO SECTION */}
      <section className="bg-[#f2f0eb]">

        <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">

          {/* Hero Content */}
          <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">

            <p className="text-xs md:text-sm tracking-[4px] text-gray-500 font-semibold mb-5">
              FIND YOUR PERFECT STYLE
            </p>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tight">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h1>

            <p className="text-gray-600 text-sm md:text-base leading-7 mt-7 max-w-lg">
              Browse through our diverse range of carefully
              curated garments, designed to bring out your
              individuality and cater to your sense of style.
            </p>

            <button
              onClick={() => navigate("/products")}
              className="bg-black text-white rounded-full py-4 px-12 mt-8 w-full sm:w-fit hover:bg-gray-800 transition font-semibold"
            >
              Shop Now
            </button>

            {/* Statistics */}
            <div className="grid grid-cols-3 gap-4 mt-12">

              <div>
                <h3 className="text-2xl md:text-3xl font-bold">
                  200+
                </h3>
                <p className="text-gray-500 text-xs mt-1">
                  International Brands
                </p>
              </div>

              <div className="border-x border-gray-300 px-3">
                <h3 className="text-2xl md:text-3xl font-bold">
                  2,000+
                </h3>
                <p className="text-gray-500 text-xs mt-1">
                  High-Quality Products
                </p>
              </div>

              <div>
                <h3 className="text-2xl md:text-3xl font-bold">
                  30,000+
                </h3>
                <p className="text-gray-500 text-xs mt-1">
                  Happy Customers
                </p>
              </div>

            </div>

          </div>

          {/* Hero Image */}
          <div className="relative min-h-[420px] lg:min-h-full overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
              alt="Fashion collection"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <span className="absolute top-12 right-8 text-6xl text-black">
              ✦
            </span>

            <span className="absolute bottom-20 left-8 text-5xl text-black">
              ✦
            </span>

          </div>

        </div>

      </section>

      {/* BRAND STRIP */}
      <section className="bg-black text-white py-9 px-5">

        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-16">

          {["VERSACE", "ZARA", "GUCCI", "PRADA", "Calvin Klein"].map(
            (brand) => (
              <h2
                key={brand}
                className="text-xl md:text-3xl font-black tracking-wider"
              >
                {brand}
              </h2>
            )
          )}

        </div>

      </section>

      {/* NEW ARRIVALS */}
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        <ProductSection
          title="New Arrivals"
          items={products.slice(0, 4)}
        />

        <hr className="border-gray-200" />

        {/* TOP SELLING */}
        <ProductSection
          title="Top Selling"
          items={products.slice(10, 14)}
        />

      </div>

      {/* BROWSE BY DRESS STYLE */}
      <section className="px-5 md:px-10 py-12">

        <div className="max-w-7xl mx-auto bg-[#f2f0eb] rounded-3xl p-6 md:p-12">

          <h2 className="text-3xl md:text-4xl font-black text-center uppercase mb-10">
            Browse By Dress Style
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {dressStyles.map((style, index) => (

              <div
                key={style.name}
                onClick={() => navigate("/products")}
                className={`relative h-64 md:h-80 rounded-2xl overflow-hidden cursor-pointer group ${
                  index === 0 || index === 3
                    ? "md:col-span-1"
                    : ""
                }`}
              >

                <img
                  src={`https://images.unsplash.com/${style.image}?auto=format&fit=crop&w=900&q=80`}
                  alt={style.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                <h3 className="absolute top-6 left-6 bg-white rounded-full px-6 py-3 text-xl font-bold">
                  {style.name}
                </h3>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* HAPPY CUSTOMERS */}
      <section className="max-w-7xl mx-auto px-5 md:px-10 py-14">

        <div className="flex items-center justify-between mb-10">

          <h2 className="text-3xl md:text-4xl font-black uppercase">
            Our Happy Customers
          </h2>

          <div className="flex gap-3">
            <button className="text-2xl" aria-label="Previous">
              ←
            </button>
            <button className="text-2xl" aria-label="Next">
              →
            </button>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {testimonials.map((item) => (

            <div
              key={item.name}
              className="border border-gray-200 rounded-2xl p-6"
            >

              <div className="text-yellow-400 text-xl mb-3">
                ★★★★★
              </div>

              <div className="flex items-center gap-2 mb-3">
                <h3 className="font-bold">
                  {item.name}
                </h3>
                <span className="text-green-600">✓</span>
              </div>

              <p className="text-gray-500 text-sm leading-6">
                "{item.review}"
              </p>

            </div>

          ))}

        </div>

      </section>

    </main>
    
    <Footer/>
    </>
  );
};

export default Home;
