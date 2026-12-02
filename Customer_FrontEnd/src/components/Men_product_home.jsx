import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'

function MensProduct() {
  const [product, setProduct] = useState([]);

  useEffect(() => {

    const fetchProducts = async () => {

      try {
        const response = await axios.get("http://localhost:3000/api/product/home");
        console.log(response.data);
        setProduct(response.data);

      } catch (error) {
        console.log(error);
      }

    };

    fetchProducts();

  }, []);

  return (
    <div className=' flex flex-col gap-5'>
      <h1 className='text-white md:text-5xl md:ml-7 ml-4 text-4xl'>Men's Product </h1>
   
        <div className=' text-green rounded-md grid md:grid-cols-5 grid-cols-2 gap-2 mx-5  '>
          {product.map((product) => (
            <div key={product._id} className='py-2 w-[200px] border bg-white rounded-md mx-auto'>
              <img src={`http://localhost:3000/${product.productImage}`}
                className='h-[150px] w-[180px] mx-auto  rounded-20 rounded-md'
              />

              <p className=' text-xl font-semibold ml-3'>{product.productName}</p>
              <p className=' text-xl font-semibold ml-3'>{product.productPrice}</p>

              <div className='w-full  m-auto flex justify-center gap-8'>
                <button className=' border-1 rounded-md px-2 '>Buy</button>
                <button className=' border- rounded-md px-2 '>Add-To-Cart</button>
              </div>

            </div>
          ))}
        </div>
    </div>
  )
}

export default MensProduct