import React from 'react'
import model2 from "../assets/photos/model2.png";
import model1 from "../assets/photos/model1.png";
import {Link} from "react-router-dom";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';
function Hero() {
const navigate = useNavigate();

  return (
    <div className='w-[98vw] flex pb-10 '>

<div className='w-[100vw]  md:w-[60vw]'>
  <h1 className=' bg-green flex md:mt-30 md:ml-11 md:text-7xl text-white 
  text-[35px] mt-4 ml-5 
  '>NEW ARRIVALS</h1>

  <div className='flex   items-center'>
  <h1 className=' md:pl-10 md:text-6xl underline decoration-yellow-400 text-white
  text-[50px]   pl-5
  '>Elevate </h1>
  <br />
    <h1 className='text-[50px] md:text-7xl text-yellow-500
    
    '>Your Style</h1>
</div>

  <p className='md:text-[20px]  md:pl-10 mt-5 text-yellow-400 text-2xl
  text-[20px] px-5
  '>Discover premium clothing designed for every occasion.
Shop the latest trends with comfort, quality, and confidence.</p>

<div className=' flex gap-30 ml-10 mt-10 
'>
  
<button onClick={()=>{
  navigate('/checkOut');
}}
className='border-2 md:w-[200px] md:py-4 flex items-center justify-center text-white hover:bg-yellow-500
 rounded-lg
w-[100px]
'> 
<ShoppingBag className='md:flex hidden'/>Shop Now
 </button>

<button onClick={()=>{
  navigate('/explore');
}}
className='border-2 md:w-[200px] flex items-center justify-center text-white hover:bg-yellow-500
 rounded-lg
w-[100px]
'> 
<ShoppingBag className='md:flex hidden'/>Shop Now
 </button>

</div>
</div>



<div className='md:flex hidden w-[40vw] pl-30   '>
 
  <img src={model1} alt="" 
  className='h-[65vh] mt-25'/>

  </div>


    </div>
  )
}

export default Hero