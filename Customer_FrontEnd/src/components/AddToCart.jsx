import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { GoPlusCircle } from "react-icons/go";
import { FiMinusCircle } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { AiTwotoneDelete } from "react-icons/ai";

function AddToCart() {
  const navigate = useNavigate();

  const { cart, setCart, quantityInc, quantityDec, totalPrice } = useContext(AppContext);
  const [message, setMessage] = useState("");
  const [button, setButton] = useState("");


  const checkCart = () => {
    navigate('/checkOut');
  }
  useEffect(() => {
    if (cart.length >= 1) {
      setMessage("");
      setButton("")
    }
    else {
      setMessage("Please Add some Product For View Cart");
      setButton("Go-to Shopping Page");
    }
   }, [cart]);

   const removeProduct = (id)=>{
   setCart(cart.filter((item) => item._id !== id));
   }

  return (
    <div className='flex justify-between md:flex-row flex-col w-100vw  md:mt-30 my-5 md:mx-10  '>

<div className='md:w-[55vw] flex flex-col gap-2 border-1 px-1'>
      <div className=' w-full border-b-2  flex justify-start md:pl-14 gap-20'>
        <h1 className=' font-bold text-xl'>Product Name</h1>
        <h1 className=' font-bold text-xl'>Price</h1>
        <h1 className=' font-bold text-xl'>Quantity</h1>
      </div>


        <div className=''>

          <div className='w-full flex flex-col items-center gap-2   '>
          <h1 className='font-bold text-2xl text-center'>
            {message}
          </h1>

           <button onClick={()=>{
            navigate('/explore')
           }}
           className='px-2 border-1 rounded-sm hover:bg-yellow-300'>
            {button}
           </button>
         </div>

          {cart.map((ele) => {
            return (

              <div key={ele._id}
                className='border-b-1  text-gray-500 rounded my-1'>

                <div className='flex md:px-10 px-2 justify-between items-center '>


                  <div className='flex items-center gap-2 ml-2'>
                  <img   src={`http://localhost:3000/${ele.productImage.replaceAll("\\", "/")}`}
                     alt={ele.productName} 
                       className="h-10 w-10 object-contain "
                       />
                  <h1 className='text-lg font-medium'>{ele.productName}</h1>
              </div>

             
                  <h1 className='text-lg '>₹{ele.productPrice}</h1>


                  <div className='flex items-center gap-2 '>
                    <GoPlusCircle onClick={() => {
                      quantityInc(ele._id);
                    }} />

                    <h1 className='text-lg font-semibold'>{ele.quantity}</h1>

                    <FiMinusCircle onClick={() => {
                      quantityDec(ele._id);
                    }}
                    />
            
                  </div>

                  
                  <h1 onClick={() => {
                    removeProduct(ele._id);
                  }}
                    className='hidden md:flex items-center border-1 hover:bg-gray-800 hover:text-white'
                  >Remove <AiTwotoneDelete /></h1>
                </div>

              </div>
            )
          })}
        </div>
</div>

{/* second div start here*/}
        <div className='bg-white md:w-[30vw] mt-2 shadow-[-10px_10px_10px_0px_gray]'>
          <h1 className='text-2xl font-bold text-center mt-2 mb-5 underline'>Order Summary</h1>
          {cart.map((ele, index) => {
            return (
              <div    key={ele._id}
               className='flex justify-between mx-5  border-b'>

                <div className='flex gap-4'>
                  <span>{index + 1}</span>
                  <h3>{ele.productName} </h3>
                </div>

                <div>
                  <h2>{ele.productPrice}</h2>
                </div>


              </div>
            )
          })}

          <div className=' font-bold border-t-3 mt-5 mx-2 flex justify-between '>
            <h1 className='ml-13 mt-2'>Total</h1>
            <h1 className='mr-5 mt-2'>{totalPrice}</h1>
          </div>

          <button onClick={checkCart}
            className='bg-gray-800 text-white py-2 mb-5 px-6 rounded-full ml-25 mt-2'>
            Proceed to Checkout
          </button>
        </div>


    

    </div>
  )
}

export default AddToCart