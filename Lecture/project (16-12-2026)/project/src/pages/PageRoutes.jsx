import { Route, Routes } from 'react-router-dom'
import PageList from './PageList.jsx'
import Navbar from '../components/Navbar.jsx' 

function PageRoutes() {
  return (
    <>
    <Navbar/>
    <Routes>
      {PageList.map(({ path, element }) => (
        <Route key={path} path={path} element={element} />
      ))}
    </Routes>
    </>
  )
}

export default PageRoutes
