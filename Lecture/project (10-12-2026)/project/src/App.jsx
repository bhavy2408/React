import { BrowserRouter } from 'react-router-dom'
import './App.css'
import PageRoutes from './pages/PageRoutes.jsx'

function App() {
  return (
    <BrowserRouter>
      <PageRoutes />
    </BrowserRouter>
  )
}

export default App
