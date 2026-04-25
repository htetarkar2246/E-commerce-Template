import './App.css'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import HomePage from './Pages/HomePage/HomePage'
import CartPage from './Pages/CartPage/CartPage'
import ProductsPage from './Pages/ProductsPage/ProductsPage'
import ContactPage from './Pages/ContactPage/ContactPage'
import ScrollToTopOnMount from './components/ScrollToTopOnMount'

function App() {
  return (
    <>
      <BrowserRouter>
        <ScrollToTopOnMount/>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/products' element={<ProductsPage/>}/>
          <Route path='/cart' element={<CartPage/>}/>
          <Route path='/contact' element={<ContactPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
