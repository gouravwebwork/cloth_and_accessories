import axios from "axios";
import React, { useState } from "react";
import { useEffect } from "react";
import { useNavigate ,  Link } from "react-router-dom";


function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:3000/api/auth/login", {
        email: formData.email,
        password: formData.password,
      },
    {
          withCredentials: true,

    }
    );
     

      if(response.status === 201){
      setFormData({
        email: "",
        password: ""
      });
          navigate('/MensProduct');
    }

    } catch (error) {


  console.log(error.response?.data?.message);

  const status = error.response?.status;

  if (status === 400) {
    navigation("/register");
  }

  else if (status === 401) {
    alert("Wrong password");

    setFormData({
      email: "",
      password: ""
    });
  }

}
  };

  useEffect(()=>{
    console.log(formData);
  }, [formData])

  return (
    <div className=" md:mt-20 py-10 flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Welcome Back
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-black"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 duration-300"
          >
            Login
          </button>

          <p className="text-center text-gray-600">
            Don't have an account?{" "}
            <Link to='/register' >
            <span className="text-black font-semibold cursor-pointer hover:underline">
              Register
            </span>
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;