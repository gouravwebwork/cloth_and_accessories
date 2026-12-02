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
    <div className=" relative  w-screen overflow-hidden flex justify-center ">



        <div className="w-[380px] py10 mb-20 mt-25  rounded-2xl border
        [box-shadow:rgba(50,50,93,0.25)_0px_30px_60px_-12px_inset,rgba(0,0,0,0.3)_0px_18px_36px_-18px_inset]">

          <h1 className="text-center text-3xl font-bold">
            Admin Login
          </h1>

          <p className="mt-2 text-center text-sm text-white/70">
            Login to access your admin panel
          </p>

          <form onSubmit={hundleSubmit} className="flex flex-col gap-5 ">

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium ml-10">
                Email
              </label>

              <input onChange={handleChange}
                name="email"
                value={login.email}
                type="email"
                placeholder="Enter your email"
                className="rounded-lg border w-80 m-auto px-4 py-3  outline-none  focus:border-white/70"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium ml-10">
                Password
              </label>

              <input onChange={handleChange}
                name="password"
                value={login.password}
                type="password"
                placeholder="Enter your password"
                className="rounded-lg border w-80 m-auto px-4 py-3 focus:border-white/70"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="mt-2 rounded-lg w-80 border m-auto py-3 font-semibold text-gray-900 transition hover:-translate-y-0.5 hover:bg-gray-200"
            >
              Login
            </button>

            <div className="flex justify-center gap-5 mb-10">
              <h3 className="ml-10">If you are not register? </h3>
              <Link to='/register'>
                <h3 className="text-yellow-400">Register</h3>
              </Link>
            </div>
          </form>

        </div>

    </div>
  );
}

export default Login;