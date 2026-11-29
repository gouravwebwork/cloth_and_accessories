import React from 'react'
import model2 from "../assets/photos/model2.png";
import model1 from "../assets/photos/model1.png";
import {Link} from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';
function Hero() {
const navigate = useNavigate();

  return (
    <div className='flex  bg-gray-700 bg-gradient-to-r from-slate-800 via-slate-700 to-gray-900 pb-20 w-full   '>

<div className='w-1/2  '>
  <h1 className='mt-30 ml-11 text-5xl text-white'>NEW ARRIVALS</h1>
  <h1 className='pt-5 pl-10 text-8xl underline decoration-yellow-400 text-white'>Elevate </h1>
  <br />
    <h1 className='text-yellow-500 text-8xl absolute top-50 left-90'>Your Style</h1>

  <p className='pl-10 mt-10 text-yellow-400 text-2xl'>Discover premium clothing designed for every occasion.
Shop the latest trends with comfort, quality, and confidence.</p>
<div className='flex ml-10 mt-10 gap-15'>
  
<button onClick={()=>{
  navigate('/checkOut');
}}
className='border-2 w-[200px] flex items-center justify-center text-white py-5 hover:bg-yellow-500 hover:text-gray-800
active:scale-95
transition duration-300 rounded-lg'> <ShoppingBag />Shop Now </button>

<Link to='/explore'>
<div className='border-2  w-[200px] flex items-center justify-center  text-white py-5  hover:bg-yellow-500 hover:text-gray-800
active:scale-95
transition duration-300 rounded-lg'><ArrowRight /> Explore Collection </div>
</Link>
</div>
</div>



<div className='w-1/2 flex relative'>
 
  <img src={model1} alt="" 
  className='object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] h-[80vh] absolute top-30 left-30'/>

   <img src={model2} alt="" 
  className='ml-20 h-[85vh] object-cover  drop-shadow-[0_20px_30px_rgba(0,0,0,0.8)] absolute top-15 right-0   '/>
</div>

    </div>
  )
}

export default Hero