
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function MensProduct() {
  const navigate = useNavigate();

  const [accessories, setAccessories] = useState([]);

  const { search, addToCart, buyProduct } = useContext(AppContext);

  useEffect(() => {

    const fetchAccessories = async () => {
      try {

        const response = await axios.get(
          "http://localhost:3000/api/product/accessories",
          {
            withCredentials: true
          }
        );

        if (response.data.success) {
          setAccessories(response.data.products);
        }

      } catch (error) {
        console.log(error);
      }
    };

    fetchAccessories();

  }, []);

  const filteredAccessories = accessories.filter((elem) =>
    elem.productName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid md:grid-cols-5 grid-cols-2 gap-5 md:mt-25 mt-5 mb-4 mx-5 ">

      {filteredAccessories.map((elem) => (

        <div
          key={elem._id}
          className="bg-yellow rounded-xl border-2 border-gray-700"
        >

          <img
            src={`http://localhost:3000/${elem.productImage}`}
            alt={elem.productName}

            className="h-[25vh] w-full rounded-xl object-cover"
          />

          <h3 className="text-lg font-semibold ml-2">
            {elem.productName}
          </h3>

          <p className="ml-2">
            ₹{elem.productPrice}
          </p>

          <div className="flex justify-between ">
            <button
              onClick={() => addToCart(elem)}
              className="bg-yellow-300 px-2 rounded-md m-2 hover:bg-green-600 hover:text-white"
            >
              Add-To-Cart
            </button>
            <button
              onClick={() => {
                buyProduct(elem);
                navigate("/checkOut");
              }}
              className="bg-yellow-300 px-2 rounded-md m-2 hover:bg-green-600 hover:text-white"
            >
              Buy
            </button>
          </div>

        </div>

      ))}

    </div>
  );
}

export default MensProduct;

