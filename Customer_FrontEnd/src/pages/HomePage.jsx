import React from 'react'
import Hero from '../components/Hero'
import Cart from '../components/Cart'
import Men_product_home from '../components/Men_product_home'
import Accessories from '../data/Accessories'
import products from '../data/Product';



function HomePage() {
  return (
    <div className="bg-gray-700 bg-gradient-to-r from-slate-800 via-slate-700 to-gray-900 pb-10">
  
        <Hero />
       <Men_product_home />
    </div>
  )
}

export default HomePage