
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setMessage("Thank you for subscribing!");
    setEmail("");
  };

  const companyLinks = [
    "About",
    "Features",
    "Works",
    "Career"
  ];

  const helpLinks = [
    "Customer Support",
    "Delivery Details",
    "Terms & Conditions",
    "Privacy Policy"
  ];

  const faqLinks = [
    "Account",
    "Manage Deliveries",
    "Orders",
    "Payments"
  ];

  const resourceLinks = [
    "Free eBooks",
    "Development Tutorial",
    "How to - Blog",
    "YouTube Playlist"
  ];

  return (
    <footer className="bg-[#f0f0f0] text-black mt-16">

      {/* NEWSLETTER */}
      <div className="max-w-7xl mx-auto px-5 md:px-10">

        <div className="relative -top-10 bg-black text-white rounded-2xl px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-8">

          <h2 className="text-2xl md:text-4xl font-black uppercase max-w-lg leading-tight">
            Stay Up To Date About Our Latest Offers
          </h2>

          <form
            onSubmit={handleSubscribe}
            className="w-full md:max-w-sm space-y-3"
          >

            {/* Email Input */}
            <div className="relative">

              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400">
                ✉
              </span>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full rounded-full bg-white text-black pl-12 pr-5 py-3 text-sm outline-none"
              />

            </div>

            {/* Subscribe Button */}
            <button
              type="submit"
              className="w-full bg-white text-black rounded-full py-3 text-sm font-semibold hover:bg-gray-200 transition"
            >
              Subscribe to Newsletter
            </button>

            {message && (
              <p className="text-green-400 text-xs text-center">
                {message}
              </p>
            )}

          </form>

        </div>

        {/* FOOTER CONTENT */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12">

          {/* BRAND */}
          <div className="col-span-2 md:col-span-1">

            <Link
              to="/"
              className="text-3xl font-black tracking-tight"
            >
              SHOP.CO
            </Link>

            <p className="text-gray-500 text-xs leading-6 mt-4">
              We have clothes that suit your style and
              which you're proud to wear. From women
              to men.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-5">

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Twitter"
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                𝕏
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center font-bold hover:bg-black hover:text-white transition"
              >
                f
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                ◎
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white transition"
              >
                ◈
              </a>

            </div>

          </div>

          {/* COMPANY */}
          <div>
            <h3 className="font-bold text-xs tracking-widest mb-5">
              COMPANY
            </h3>

            <ul className="space-y-4">
              {companyLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 text-xs hover:text-black transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* HELP */}
          <div>
            <h3 className="font-bold text-xs tracking-widest mb-5">
              HELP
            </h3>

            <ul className="space-y-4">
              {helpLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 text-xs hover:text-black transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* FAQ */}
          <div>
            <h3 className="font-bold text-xs tracking-widest mb-5">
              FAQ
            </h3>

            <ul className="space-y-4">
              {faqLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 text-xs hover:text-black transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="font-bold text-xs tracking-widest mb-5">
              RESOURCES
            </h3>

            <ul className="space-y-4">
              {resourceLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 text-xs hover:text-black transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-gray-300 py-6 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-xs text-gray-500 text-center">
            SHOP.CO © 2000-2026, All Rights Reserved
          </p>

          {/* Payment Methods */}
          <div className="flex items-center gap-2">

            {["VISA", "Mastercard", "PayPal", "G Pay", "Apple Pay"].map(
              (payment) => (
                <div
                  key={payment}
                  className="bg-white rounded-md px-2 py-2 text-[10px] font-bold"
                >
                  {payment}
                </div>
              )
            )}

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
