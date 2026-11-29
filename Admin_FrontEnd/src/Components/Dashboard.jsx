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
        console.log(res);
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
    <div className='pb-10 h-screen  bg-blue-600 flex  gap-10'>

      <div className=' mt-20 py-10 px-10 w-[20vw] h-[86vh] bg-blue-700 flex flex-col justify-between '>

        <div className=''>
          <Link className='text-white text-2xl underline'>Slider</Link>
        </div>

        <div className='flex flex-col gap-3'>
          <Link className='text-white text-2xl underline'>Dashboard</Link>
          <Link className='text-white text-2xl underline'>Products</Link>
          <Link className='text-white text-2xl underline'>Orders</Link>
          <Link className='text-white text-2xl underline'>Users</Link>
        </div>

        <div>
          <Link className='text-white text-2xl underline '>Logout</Link>
        </div>

      </div>
      <div>
        <h1 className='mt-20 text-5xl text-yellow-400 underline'>Dashboard</h1>

        <div className='flex mt-5 gap-20 sticky top-20 bg-blue-600'>
          <div className='h-40 w-40 bg-blue-700  rounded-xl flex  items-center gap-6 flex-col pt-2 text-white'>
            <h1 className='text-2xl text-yellow-300'>Total Products</h1>
            <h1 className='text-5xl font-semibold '>{adminProduct.length}</h1>
          </div>
          <div className='h-40 w-40 bg-blue-700  rounded-xl flex  items-center gap-6 flex-col pt-2 text-white'>
            <h1 className='text-2xl text-yellow-300'>Total Orders</h1>
            <h1 className='text-5xl font-semibold'>{adminTotalOrders}</h1>
          </div>
          <div className='h-40 w-40 bg-blue-700  rounded-xl flex  items-center gap-6 flex-col pt-2 text-white'>
            <h1 className='text-2xl text-yellow-300'>Users</h1>
            <h1 className='text-5xl font-semibold'>{adminTotalUsers}</h1>
          </div>
          <div className='h-40 w-40 bg-blue-700 rounded-xl flex items-center gap-6 flex-col pt-2 text-white'>
            <h1 className='text-2xl text-yellow-300'>Revenue</h1>
            <h1 className='text-5xl font-semibold'>{adminTotalRevenues}</h1>
          </div>
        </div>




        <h1 className=' text-5xl text-yellow-400 underline sticky top-60 bg-blue-600'>Recent Order's</h1>


    {/* Heading - sirf ek baar */}
<div className='flex justify-between mt-5 border-2 border-yellow-300 gap-10 w-[75vw] py-3 sticky top-72 bg-blue-600'>

    <div className='text-3xl text-yellow-300'>
        Customer ID
    </div>

    <div className='text-3xl text-yellow-300'>
        Product
    </div>

    <div className='text-3xl text-yellow-300'>
        Customer
    </div>

    <div className='text-3xl text-yellow-300'>
        Amount
    </div>

    <div className='text-3xl text-yellow-300'>
        Status
    </div>

</div>


{/* Orders - sirf data repeat hoga */}
{recentOrders.map((order) => (

    <div
        key={order._id}
        className='flex justify-between   w-[75vw] mt-5 '
    >

        <div className='text-xl text-white w-[12vw] pl-2'>
            #{order._id.slice(-6)}
        </div>

        <div className='text-xl text-white w-[12vw]  pl-20 '>
            Shirt
        </div>

        <div className='text-xl text-white w-[12vw] ml-20 pl-5  bg-red-400'>
            {order.name}
        </div>

        <div className='text-xl text-white w-[12vw] pl-14 bg-red-600'>
            ₹{order.totalPrice}
        </div>

        <div className='text-xl text-white w-[12vw] pl-18'>
            {order.orderStatus}
        </div>

    </div>

))}


      </div>
    </div>
  )
}

export default Dashboard