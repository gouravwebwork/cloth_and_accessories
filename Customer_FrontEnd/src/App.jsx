import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import MensProduct from './pages/ShoppingPage'

import Footer from './components/Footer'
import About from './pages/About'
import ScrollToTop from './components/ScrollTop'
import Register from './components/Register'
import Login from './components/Login'
import ProtectedRoute from './components/ProtectedRoute'
import SearchPage from './components/SearchPage'
import CartPage from './pages/CartPage'
import CheckOutPage from './pages/CheckOutPage'


function App() {
  return (
    <div>
      <ScrollToTop />
      <Navbar />

      <Routes>

        <Route path="/" element={<HomePage />} />
        
        <Route
          path="/MensProduct"
          element={
            <ProtectedRoute>
              <MensProduct />
            </ProtectedRoute>

          }
        />
       
        <Route path='/about' element={<About />} />
        <Route path='/explore' element={<MensProduct />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/search' element={<SearchPage />} />
        <Route path='/cartpage' element={<CartPage />} />
        <Route path='/checkOut' element={  <ProtectedRoute><CheckOutPage /></ProtectedRoute> }/>
         
      </Routes>
      <Footer />


    </div>
  )
}

export default App