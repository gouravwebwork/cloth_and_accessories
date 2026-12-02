import React from 'react'
import { FaInstagram, FaWhatsapp, FaFacebook, FaTwitter,  } from "react-icons/fa6"

function Footer() {
  return (
    <div  className='bg-gray-600 '>
      <div className='md:flex md:justify-between  md:flex-row  flex-col  md:pt-10 mx-10 '>

        <div>
          <h1 className='text-white text-2xl md:mb-2 '>Quick Links</h1>
          <li className='text-white list-none'>Shop</li>
          <li className='text-white list-none'>About Us</li>
          <li className='text-white list-none'>New Arrivals</li>
        </div>

        <div>
          <h1 className='text-white text-2xl md:mb-2 '>Categories</h1>
          <li className='text-white list-none'>Cloths</li>
          <li className='text-white list-none'>Men-Accories</li>
          <li className='text-white list-none'>Shoes</li>
        </div>

        <div>
          <h1 className='text-white text-2xl mb-2 '>Customer-Care</h1>
          <li className='text-white list-none'>Contact-US</li>
          <li className='text-white list-none'>FAQ</li>
          <li className='text-white list-none'>ReturnPolicy</li>
        </div>

      </div>

      <div className='flex items-center text-white gap-10 pb-10 mt-6'>
        <h1 className='text-white text-3xl ml-10'>Social Icons</h1>
        <div className='flex gap-5 text-3xl'>
          <a href="https://www.instagram.com/gourav_2oo5"
            target="_blank"
            rel="noopener noreferrer"
          >

            <FaInstagram />
          </a>
          <a href="https://wa.me/8278441645?text=Hello%20mujhe%20aapke%20products%20ke%20bare%20me%20janna%20hai"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
          </a>

          <FaFacebook />
          <FaTwitter />
        </div>
      </div>
    </div>
  )
}

export default Footer