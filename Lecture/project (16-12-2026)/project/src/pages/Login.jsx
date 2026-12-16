
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });

    setError("");
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    // Demo login
    alert("Login form submitted successfully!");

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-5 py-12">

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE - IMAGE */}
        <div className="hidden lg:block relative h-[650px] rounded-3xl overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
            alt="Fashion store"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-12">

            <h1 className="text-white text-5xl font-black leading-tight">
              YOUR STYLE.
              <br />
              YOUR STORY.
            </h1>

            <p className="text-gray-200 mt-5 text-lg">
              Discover fashion that speaks your personality.
              Welcome to SHOP.CO.
            </p>

          </div>

        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="w-full max-w-md mx-auto">

          {/* Logo */}
          <Link
            to="/"
            className="text-4xl font-black tracking-tight"
          >
            SHOP.CO
          </Link>

          <div className="mt-10">

            <h2 className="text-3xl md:text-4xl font-black">
              Welcome Back!
            </h2>

            <p className="text-gray-500 mt-3">
              Enter your details to access your account.
            </p>

          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-9 space-y-6">

            {/* Email */}
            <div>

              <label className="block font-semibold text-sm mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full bg-gray-100 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-black transition"
              />

            </div>

            {/* Password */}
            <div>

              <label className="block font-semibold text-sm mb-2">
                Password
              </label>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full bg-gray-100 rounded-xl px-5 py-4 pr-20 outline-none focus:ring-2 focus:ring-black transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* Remember & Forgot Password */}
            <div className="flex items-center justify-between gap-2">

              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">

                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 accent-black"
                />

                Remember me

              </label>

              <Link
                to="/forgot-password"
                className="text-sm font-semibold hover:underline"
              >
                Forgot Password?
              </Link>

            </div>

            {/* Error Message */}
            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-black text-white rounded-full py-4 font-semibold hover:bg-gray-800 transition"
            >
              Login to Your Account
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-7">

            <div className="flex-1 h-px bg-gray-200"></div>

            <span className="text-gray-400 text-sm">
              OR
            </span>

            <div className="flex-1 h-px bg-gray-200"></div>

          </div>

          {/* Google Button */}
          <button
            type="button"
            className="w-full border border-gray-300 rounded-full py-4 flex items-center justify-center gap-3 font-semibold hover:bg-gray-50 transition"
          >
            <span className="text-xl font-bold">G</span>
            Continue with Google
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-500 mt-8 text-sm">

            Don't have an account?

            <Link
              to="/register"
              className="text-black font-bold ml-2 hover:underline"
            >
              Sign Up
            </Link>

          </p>

        </div>

      </div>

    </div>
  );
};

export default Login;
