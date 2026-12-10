import Cart from './Cart.jsx'
import ErrorPage from './ErrorPage.jsx'
import Home from './Home.jsx'
import Login from './Login.jsx'
import ProductDetails from './ProductDetails.jsx'
import Register from './Register.jsx'
import Wishlist from './Wishlist.jsx'

const PageList = [
  { path: '/', element: <Home /> },
  { path: '/cart', element: <Cart /> },
  { path: '/login', element: <Login /> },
  { path: '/products/:id', element: <ProductDetails /> },
  { path: '/register', element: <Register /> },
  { path: '/wishlist', element: <Wishlist /> },
  { path: '*', element: <ErrorPage /> },
]

export default PageList
