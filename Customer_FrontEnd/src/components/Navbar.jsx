import React, { useContext } from "react";

import { Link, Navigate } from "react-router-dom";
import { IoSearchSharp } from "react-icons/io5";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";


function Navbar() {
    const navigate = useNavigate();

    const { search, setSearch, cart } = useContext(AppContext);

    return (
        <div className='py-6 flex z-50 w-screen bg-gray-800 items-center justify-between px-5  fixed top-0'>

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

                <div className='group '>
                    <h3 className='hover:border-b-2 border-yellow-500 transition duration-900'>Admin-Login</h3>
                    <ul className='hidden group-hover:block absolute bg-gray-800 px-5 py-1'>
                        <Link to='/register'>
                            <li className='hover:border-b-2 border-yellow-500 transition duration-900'>Register</li>
                        </Link>

                        <Link to='/login'>
                            <li className='hover:border-b-2 border-yellow-500 transition duration-900'>Login</li>
                        </Link>
                    </ul>
                </div>

            </div>
        </div>
    )
}

export default Navbar