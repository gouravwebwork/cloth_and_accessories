import React, { useState, useEffect } from 'react';
import background from '../assets/images/background.avif';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';



function Dashboard() {
  const navigate = useNavigate();


  const [adminProduct, setAdminProduct] = useState([]);
  const adminProducts = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/adminproducts",
        {
          withCredentials: true
        }
      );
      if (response.data.success) {
        setAdminProduct(response.data.products);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const [adminTotalOrders, setAdminTotalOrders] = useState(0);
  const adminTotalOrder = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/adminTotalOrders",
        {
          withCredentials: true,
        }
      );
      if (response.data.success) {
        setAdminTotalOrders(response.data.totalOrders);
      }
    } catch (error) {
      console.log(error);
    }
  }

  const [adminTotalUsers, setAdminTotalUsers] = useState(0);
  const adminTotalUser = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/users", {
        withCredentials: true,
      },
      )
      if (response.data.success) {
        setAdminTotalUsers(response.data.users.length);
      }
    } catch (error) {
      console.log(error.response.data.message);
    }
  }

  const [adminTotalRevenues, setAdminTotalRevenues] = useState(0);
  const adminTotalRevenue = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/revenue",
        {
          withCredentials: true,
        },
      );
      if (response.data.success) {
        setAdminTotalRevenues(response.data.revenue);
      };
    } catch (error) {
      console.log(error.response.data.message);
    };
  }

  const [recentOrders, setRecentOrders] = useState([]);
  const recentOrder = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/recentOrder", {
        withCredentials: true,
      });
      if (res.data.success) {
        setRecentOrders(res.data.orders);
      }
    } catch (error) {
      alert(error.res.data.message);
    }
  }


  useEffect(() => {
    adminProducts();
    adminTotalOrder();
    adminTotalUser();
    adminTotalRevenue();
    recentOrder();
    const interval = setInterval(() => {
      adminProducts();
      adminTotalOrder();
      adminTotalUser();
      adminTotalRevenue();
      recentOrder();
    }, 5000);

    return () => clearInterval(interval);
  }, []);


  return (
    <div className="w-full  h-screen flex flex-col 
    ">


      <div>
        <h1 className=' mt-24 ml-15 text-4xl '>Admin Dashboard</h1>

      </div>

      <div className='flex  justify-between px-5 mx-10 rounded-xl py-6'>

        <div className='h-40 w-40 bg-white border-1 rounded-xl flex  items-center gap-6 flex-col pt-2 '>
          <h1 className='text-2xl '>Total Products</h1>
          <h1 className='text-5xl font-semibold text-black'>{adminProduct.length}</h1>
        </div>

        <div className='h-40 w-40 border-1  rounded-xl flex  items-center gap-6 flex-col pt-2'>
          <h1 className='text-2xl '>Total Orders</h1>
          <h1 className='text-5xl font-semibold'>{adminTotalOrders}</h1>
        </div>

        <div className='h-40 w-40   rounded-xl flex  items-center gap-6 flex-col pt-2 border-1'>
          <h1 className='text-2xl '>Users</h1>
          <h1 className='text-5xl font-semibold'>{adminTotalUsers}</h1>
        </div>

        <div className='h-40 w-40  rounded-xl flex items-center gap-6 flex-col pt-2 border-1'>
          <h1 className='text-2xl '>Total-Sales</h1>
          <h1 className='text-5xl font-semibold'>{adminTotalRevenues}</h1>
        </div>

      </div>




      <h1 className=' text-4xl  ml-15 my-2'>Recent Order's</h1>


      {/* Heading - sirf ek baar */}
      <div className=' flex justify-around border-y-2 mb-2  '>

        <div className='text-3xl '>
          Customer ID
        </div>

        <div className='text-3xl '>
          Product
        </div>

        <div className='text-3xl '>
          Customer
        </div>

        <div className='text-3xl '>
          Amount
        </div>

        <div className='text-3xl '>
          Status
        </div>

      </div>


      {/* Orders - sirf data repeat hoga */}
      {recentOrders.map((order) => (

        <div
          key={order._id}
          className='flex justify-around gap-5 border-b  '
        >
          <div className='text-xl '>
            {`#...${order._id.slice(-6)}`}
          </div>

          <div className='text-xl ml-15  '>
            Shirt
          </div>

          <div className='text-xl  '>
            {order.name}
          </div>

          <div className='text-xl   '>
            ₹{order.totalPrice}
          </div>

          <div className='text-xl '>
            {order.orderStatus}
          </div>

        </div>

      ))}



    </div>
  )
}

export default Dashboard