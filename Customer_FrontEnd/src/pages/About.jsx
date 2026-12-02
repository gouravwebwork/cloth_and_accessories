import React from 'react'
import Welcome from '../components/Welcome'
import Mission from '../components/Mission'
import Hero from '../components/Hero'
import WhyChoode from '../components/WhyChoose'

function Aboutus() {
  return (
    <div className='bg-gray-700 bg-gradient-to-r from-slate-800 via-slate-700 to-gray-900'>
     <div className=' pb-20 text-center border-t-1 border-white'>
         <h1 className='text-yellow-400 md:text-8xl text-6xl  py-10 mt-20'>About Us</h1>
   <Welcome />
   <Mission />
   <WhyChoode />
   </div>
   </div>
  )
}

export default Aboutus