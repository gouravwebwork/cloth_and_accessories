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
    <div className='bg-gray-300 mt-30 mb-15 mx-10 '>

      <div className='relative pt-5'>
        <h1 className='absolute left-40  font-bold text-xl'>Product Name</h1>
        <h1 className='absolute left-112 font-bold text-xl'>Price</h1>
        <h1 className='absolute left-132 font-bold text-xl'>Quantity</h1>
      </div>

      <div className='flex flex-row gap-10 ml-15 py-5 '>

        <div className=''>
          <h1 className=' w-[50vw]  text-2xl  text-black font-bold text-center '>
            {message}
             </h1>
           <button onClick={()=>{
            navigate('/explore')
           }}
           className='ml-50  border-gray-500 bg-yellow-400 text-xl px-2 rounded-md'>
            {button}
           </button>
         

          {cart.map((ele) => {
            return (

              <div key={ele._id}
                className='bg-white w-[50vw] mt-1 max-w-4xl border  flex items-center
                 justify-between p-2 overflow-hidden  text-gray-500 rounded'>

                <div className='flex items-center gap-4'>
                  <img   src={`http://localhost:3000/${ele.productImage.replaceAll("\\", "/")}`}
                     alt={ele.productName} 
                       className="h-20 w-20 object-cover rounded"
                       />
                  <h1 className='text-lg font-medium'>{ele.productName}</h1>
                </div>

                <div className='flex gap-8 '>
                  <h1 className='text-lg'>₹{ele.productPrice}</h1>

                  <div className='flex items-center gap-2'>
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
                    className='flex items-center border-1 hover:bg-gray-800 hover:text-white'
                  >Remove <AiTwotoneDelete /></h1>
                </div>

              </div>
            )
          })}
        </div>

        <div className='bg-white min-h-[100px] w-[30vw] mt-2'>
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

    </div>
  )
}

export default AddToCart