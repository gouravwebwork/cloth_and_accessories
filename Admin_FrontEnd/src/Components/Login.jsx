import React from "react";
import background from "../assets/images/background.avif";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Login() {

  const navigate = useNavigate();
 
  const [login, setLogin] = useState({
    email: "",
    password: "",
  })

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value
    })
  }

  const hundleSubmit = async (e) => {
    e.preventDefault();
    if (!login.email || !login.password) {
      alert("Fill all Fields");
      return;
    }

    try {
      const response = await axios.post("http://localhost:3000/api/auth/admin/login",
        login,
        {
          withCredentials: true
        }
      );
      if (response.data.success) {
        navigate('/dashboard');

        setLogin({
          email: "",
          password: "",
        })
      }

    } catch (error) {
      if (error.response.status === 400) {
        alert(error.response.data.message);
      }
      else if (error.response.status === 404) {
        alert(error.response.data.message);
        navigate('/register');
      }
      else if (error.response.status === 401) {
        alert(error.response.data.message);
      }
      else if (error.response.status === 200) {
        alert(error.response.data.message);
      }
    }
  }

  

  return (
    <div className=" relative h-screen w-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={background}
        alt="Background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Login Box */}
      <div className="relative z-10 flex h-full w-full items-center justify-center mt-10">

        <div className="w-[380px]  rounded-2xl border border-white/20 bg-white/10 p-10 text-white shadow-2xl backdrop-blur-md">

          <h1 className="text-center text-3xl font-bold">
            Admin Login
          </h1>

          <p className="mt-2 mb-8 text-center text-sm text-white/70">
            Login to access your admin panel
          </p>

          <form onSubmit={hundleSubmit} className="flex flex-col gap-5 ">

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Email
              </label>

              <input onChange={handleChange}
                name="email"
                value={login.email}
                type="email"
                placeholder="Enter your email"
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50 focus:border-white/70"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">
                Password
              </label>

              <input onChange={handleChange}
                name="password"
                value={login.password}
                type="password"
                placeholder="Enter your password"
                className="rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-white/50 focus:border-white/70"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-2 rounded-lg bg-white py-3 font-semibold text-gray-900 transition hover:-translate-y-0.5 hover:bg-gray-200"
            >
              Login
            </button>
            <div className="flex gap-2">
              <h3 className="ml-10">If you are not register? </h3>
              <Link to='/register'>
                <h3 className="text-yellow-400">Register</h3>
              </Link>
            </div>
          </form>

        </div>

      </div>

    </div>
  );
}

export default Login;