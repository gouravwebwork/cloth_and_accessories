import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";
import products from "../data/Product";
import accessories from "../data/Accessories";
import { useEffect } from "react";


function SearchPage() {

  const { search, setSearch, addToCart } = useContext(AppContext);

  const allProducts = [
    ...products,
    ...accessories
  ];

  const filteredProducts = allProducts.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())

  );
  
  useEffect(() => {
    return () => {
      setSearch("");
    };
  }, []);


  return (
   <div className='grid grid-cols-5 gap-5  mx-10  mt-30   overflow-hidden'>
      { filteredProducts.map((elem) => {
      return(
        <div  key={elem.id} className='bg-white w-[15vw] rounded-xl mb-10 border-2 border-gray-700'>
          

        <img src={elem.image} alt=""
          className='h-[25vh]  w-full rounded-xl ' />

        <h3 className="text-lg font-semibold ml-2">{elem.name}</h3>
          
        <h3 className='text-black  ml-2 items-left'>{elem.rating}   </h3>
          
     

        <div className='flex ml-2 '>Price = <h2>₹{elem.price} Only</h2></div>

        <div className='flex justify-between mx-2 mt-1 pb-4'>
          <button onClick={() =>{
            addToCart(elem)
          }}
          className='bg-yellow-500  px-1 rounded-md'>
            Add-To-Cart
            </button>
          <button className='bg-yellow-500 px-2 rounded-md'>Buy</button>
        </div>
    </div>
      )
      })}
 </div>
  );
}

export default SearchPage;