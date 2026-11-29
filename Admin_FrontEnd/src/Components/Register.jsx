import React, { useEffect, useState } from "react";
import background from "../assets/images/background.avif";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Register() {

  const navigate = useNavigate();

  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  const handleChange = (e) => {
    setAdmin({
      ...admin,
      [e.target.name]: e.target.value
    })

  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (admin.password !== admin.confirmPassword) {
      alert("Password and Confirm Password do not match");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/auth/admin/register", admin);
      if (response.data.success) {
        alert("Admin register successfully");
        setAdmin({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
        });

        navigate("/login");
      };

    
    

    } catch (error) {
      if(error.response?.status === 400){
      alert(error.response.data.message);
     }
    else if(error.response.status === 409){
      alert(error.response.data.message);
     }
    else if(error.response.status === 201){
      alert(error.response.data.message);
     }
    }
  }


  return (
    <div className="relative  w-screen overflow-hidden">

      {/* Background */}
      <img
        src={background}
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Register Box */}
      <div className="relative z-10 flex  w-full items-center justify-center px-4 mt-15 mb-20 ">

        <div className="w-full max-w-[420px] rounded-2xl border border-white/20 bg-white/10 p-8 text-white shadow-2xl backdrop-blur-md">

          <h1 className="text-center text-3xl font-bold ">
            Admin Register
          </h1>

          <p className="mt-2 mb-2 text-center text-sm text-white/70">
            Create your admin account
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-2">

            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">
                Full Name
              </label>

              <input
                name="name"
                onChange={handleChange}
                value={admin.name}
                type="text"
                placeholder="Enter your name"
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50 focus:border-white/80"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">
                Email
              </label>

              <input
                name="email"
                onChange={handleChange}
                value={admin.email}
                type="email"
                placeholder="Enter your email"
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50 focus:border-white/80"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">
                Password
              </label>

              <input
                name="password"
                onChange={handleChange}
                value={admin.password}
                type="password"
                placeholder="Enter your password"
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50 focus:border-white/80"
              />
            </div>

            {/* Confirm Password */}
            <div className="flex flex-col gap-1">
              <label className="text-sm font-medium">
                Confirm Password
              </label>

              <input
               name="confirmPassword"
                onChange={handleChange}
                value={admin.confirmPassword}
                type="password"
                placeholder="Confirm your password"
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50 focus:border-white/80"
              />
            </div>

            {/* Register Button */}
            <button
              type="submit"
              className="mt-2 rounded-lg bg-white py-3 font-semibold text-gray-900 transition hover:-translate-y-0.5 hover:bg-gray-200"
            >
              Create Account
            </button>

          </form>

          <p className="mt-4 text-center text-sm text-white/70">
            Already have an account?
            <span className="ml-1 cursor-pointer font-semibold text-yellow-400 hover:underline">
              <Link to='/login'>
                Login
              </Link>
            </span>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Register;