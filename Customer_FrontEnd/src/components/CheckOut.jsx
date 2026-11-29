import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { MdNoStroller } from "react-icons/md";

function Checkout() {
  const { totalPrice, buyTotal,  selectedProduct, cart, setCart } = useContext(AppContext);
  
  const [success, setSuccess] = useState(false);

  const [customerInfo, setCustomerInfo] = useState({
    full_Name: "",
    email: "",
    phone: "",
    full_Addreas: "",
    city: "",
    state: "",
    pincode: ""
  });

  const handleChange = async (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value,
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (cart.length >= 1 || selectedProduct) {
      try {
        const response = await axios.post("http://localhost:3000/order/Product", {
          customerInfo,
          cart,
          totalPrice
        },
          {
            withCredentials: true,
          });


        setCustomerInfo({
          full_Name: "",
          email: "",
          phone: "",
          full_Addreas: "",
          city: "",
          state: "",
          pincode: ""
        })

        if (response.data.success) {
          setSuccess(true)
          setCart([]);
        }

      } catch (error) {
      if (error.response.status === 401) {
        alert(error.response.data.message);
      }
      else if (error.response.status === 500) {
        alert("Something wrong");
      }
    }
      }

      else{
        alert("Please Add Some Product ");
      }
     
  }

const finalProductPrice = selectedProduct ? buyTotal : totalPrice;

  if (success) {
    return (
      <div className="flex justify-center my-36">
        <h1 className="text-5xl underline font-bold text-green-600">
          Order Placed Successfully 🎉
        </h1>
      </div>
    );
  }




  return (
    <div className="min-h-screen bg-gray-100 pt-28  px-10 ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* Address Form */}
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-3xl font-bold mb-6">Checkout</h1>

          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              name="full_Name"
              value={customerInfo.full_Name}
              type="text"
              placeholder="Full Name"
              className="w-full border rounded-md p-3 outline-none"
              onChange={handleChange}
            />

            <input
              name="email"
              value={customerInfo.email}
              type="email"
              placeholder="Email"
              className="w-full border rounded-md p-3 outline-none"
              onChange={handleChange}
            />

            <input
              name="phone"
              value={customerInfo.phone}
              type="tel"
              placeholder="Phone Number"
              className="w-full border rounded-md p-3 outline-none"
              onChange={handleChange}
            />

            <textarea
              name="full_Addreas"
              value={customerInfo.full_Addreas}
              placeholder="Full Address"
              rows="4"
              className="w-full border rounded-md p-3 outline-none"
              onChange={handleChange}
            ></textarea>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="city"
                value={customerInfo.city}
                type="text"
                placeholder="City"
                className="border rounded-md p-3 outline-none"
                onChange={handleChange}
              />

              <input
                name="state"
                value={customerInfo.state}
                type="text"
                placeholder="State"
                className="border rounded-md p-3 outline-none"
                onChange={handleChange}
              />
            </div>

            <input
              name="pincode"
              value={customerInfo.pincode}
              type="number"
              placeholder="Pincode"
              className="w-full border rounded-md p-3 outline-none"
              onChange={handleChange}
            />
            <button className="w-full bg-black text-white py-3 rounded-lg mt-8 hover:bg-gray-800">
              Place Order
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="bg-white p-8 rounded-lg shadow-md h-fit">

          <h2 className="text-2xl font-bold mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between mb-4">
            <span>Subtotal</span>
            <span>₹{finalProductPrice}</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>Shipping</span>
            <span>₹50</span>
          </div>

          <div className="flex justify-between mb-4">
            <span>GST</span>
            <span>₹100</span>
          </div>

          <hr />

          <div className="flex justify-between text-xl font-bold mt-5">
            <span>Total</span>
            <span>₹{finalProductPrice + 150}</span>
          </div>

          <button onClick={handleSubmit}

            className="w-full bg-black text-white rounded-lg py-3 mt-8 hover:bg-gray-800">
            Place Order
          </button>

        </div>

      </div>
    </div>
  );
}

export default Checkout;