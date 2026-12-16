import { BrowserRouter } from 'react-router-dom'
import './App.css'
import PageRoutes from './pages/PageRoutes.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <BrowserRouter>
      <PageRoutes />
      <Footer />
    </BrowserRouter>
  )
}

export default App
