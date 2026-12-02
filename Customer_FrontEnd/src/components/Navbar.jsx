import React, { useContext, useState } from "react";

import { Link, Navigate } from "react-router-dom";
import { IoSearchSharp } from "react-icons/io5";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

//import icons here
import { FaRegUser } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

function Navbar() {
    const navigate = useNavigate();

    const [menu, setMenu] = useState(false);

    const { search, setSearch, cart } = useContext(AppContext);

    return (
        <div>
            
     <div className="md:hidden w-full py-2 px-4 border-b-2">

  <div className="flex justify-between items-center">
    <h1 className="text-3xl">499 Store</h1>

    <GiHamburgerMenu
      className="text-2xl cursor-pointer"
      onClick={() => setMenu(!menu)}
    />
  </div>

  {menu && (
    <div className="flex flex-col gap-4 mt-5 bg-gray-800 text-white p-5">

      <Link to="/" onClick={() => setMenu(false)}>Home</Link>

      <Link to="/MensProduct" onClick={() => setMenu(false)}>Shop</Link>

      <Link to="/about" onClick={() => setMenu(false)}>About</Link>

      <Link to="/cartpage" onClick={() => setMenu(false)}>Cart</Link>

      <Link to="/register" onClick={() => setMenu(false)}>Register</Link>

      <Link to="/login" onClick={() => setMenu(false)}>Login</Link>

    </div>
  )}

</div>


        <div className='hidden md:flex py-6 flex z-50 w-screen bg-gray-800 items-center justify-between px-5  fixed top-0'>




            <div className='flex gap-8 text-xl text-white'>
                <Link to='/' >
                    <h3
                        className='hover:border-b-2 border-yellow-500 transition duration-900'
                    >Home</h3>
                </Link>
                <Link to='/MensProduct'>
                    <h3
                        className='hover:border-b-2 border-yellow-500 transition duration-900'
                    >Shop</h3>
                </Link>

                <Link to='/about' >
                    <h3
                        className='hover:border-b-2 border-yellow-500 transition duration-900'
                    >About</h3>
                </Link>


                <h3
                    className='hover:border-b-2 border-yellow-500 transition duration-900'
                >Contact</h3>

            </div>

            <div className='flex gap-5 text-xl text-white mr-5'>

                <div className='w-70 h-10 bg-black flex items-center rounded-full overflow-hidden relative'>
                    <IoSearchSharp className="ml-4" />
                    <input type="text"
                        value={search}
                        placeholder="Search Products"
                        onChange={(e) => {
                            setSearch(e.target.value);
                            navigate('/search');
                        }}
                        className="w-full h-full pl-10  absolute"
                    />
                </div>
                <Link to='/cartpage'>
                    <h3 className='hover:border-b-2 border-yellow-500 transition duration-900'>
                        Cart</h3>
                </Link>

                <div className="relative group cursor-pointer">
                    <FaRegUser className="text-2xl" />

                    <div className="absolute right-0 top-full hidden group-hover:block  bg-white text-black shadow-lg rounded-md">
                        <Link to="/register">
                            <p className="px-2 hover:bg-gray-200">Register</p>
                        </Link>

                        <Link to="/login">
                            <p className="px-2 hover:bg-gray-200 border-bottom-2">Login</p>
                        </Link>
                    </div>
                </div>

          </div>
            </div>
        </div>
    )
}

export default Navbar