import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cart({ title, buttonText, link }) {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    const getProducts = async () => {

      try {

        const response = await axios.get(
          "http://localhost:3000/api/product/home"
        );

        setProducts(response.data);
        console.log(response.data);

      } catch (error) {

        console.log("Error fetching products:", error);

      }

    };

    getProducts();

  }, []);


  return (

    <div className="flex flex-col">

      {/* Heading */}

      <h1 className="text-white flex ml-10 underline text-6xl mt-10">
        {title}
      </h1>


      {/* Products */}

      <div className="grid grid-cols-5 gap-5 mx-10 mt-10 overflow-hidden">

        {products.slice(0, 5).map((elem) => {

          return (

            <div
              key={elem._id}
              className="bg-white w-[15vw] rounded-xl overflow-hidden"
            >

              {/* Image */}

              <img
                src={`http://localhost:3000/${elem.productImage}`}
                alt={elem.productName}
                className="h-[25vh] w-full object-cover"
              />


              {/* Product Name */}

              <h3 className="text-lg font-semibold ml-2 mt-2">
                {elem.productName}
              </h3>


              {/* Price */}

              <div className="flex ml-2 mt-2">

                <span>Price = </span>

                <h2 className="ml-1">
                  ₹{elem.productPrice} Only
                </h2>

              </div>


              {/* Buttons */}

              <div className="flex justify-between mx-2 pb-4 mt-3">

                <button
                  className="bg-yellow-500 px-2 py-1 rounded-md"
                >
                  Add-To-Cart
                </button>

                <button
                  className="bg-yellow-500 px-3 py-1 rounded-md"
                >
                  Buy
                </button>

              </div>

            </div>

          );

        })}

      </div>


      {/* View More Button */}

      {buttonText && (

        <div className="flex justify-center my-10">

          <Link to={link}>

            <button className="border h-12 px-5 rounded-full bg-yellow-500">

              {buttonText}

            </button>

          </Link>

        </div>

      )}

    </div>

  );

}

export default Cart;