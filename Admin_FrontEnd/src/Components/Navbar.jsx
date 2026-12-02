import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-black px-6 py-4 text-white backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold tracking-wide">
            AdminPanel
          </h1>

          <p className="text-xs text-white/50">
            Management System
          </p>
        </div>


        {/* Navigation */}
        <div className="hidden items-center gap-8 md:flex">

        <Link to='/dashboard'> Dashboard </Link>
          
          <Link to='/products'>Products</Link>


          <Link to='/login'>Login</Link>
          <Link to='/register'>Register</Link>

        </div>


        {/* Admin Profile */}
        <div className="flex items-center gap-4">

        


          {/* Profile */}
          <div className="flex items-center gap-3 border-l border-white/20 pl-4 ">

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 font-semibold backdrop-blur-md">
              A
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold">
                Admin
              </p>

              <p className="text-xs text-white/50">
                Administrator
              </p>
            </div>

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;