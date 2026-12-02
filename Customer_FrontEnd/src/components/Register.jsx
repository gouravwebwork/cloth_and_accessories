import React, { useState } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';



function Register() {

    const navigation = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const submitHandler = async (e) => {
        e.preventDefault();


        try {
            if (formData.password !== formData.confirmPassword) {
                return alert("Password do not match");
            }
            const response = await axios.post("http://localhost:3000/api/auth/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });
            if (response.status === 201) {
                alert(response.data.message);
                navigation('/Accessories');
            }

            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: ""
            });



        } catch (error) {
           const status = error.response?.status;
            if (status === 400) {
                alert(error.response.data.message);
                navigation('/');
            }
            else if (status === 409) {
                alert(error.response.data.message);
                navigation('/login')
            }

        }

    }

    return (
        <div className='flex justify-center w-screen mt-20 py-5   bg-gray-200'>
            <div className='w-120 text-center rounded-xl pb-10 bg-white'>
                <form onSubmit={submitHandler}
                    className='flex flex-col items-center gap-5'>
                    <h1 className='text-3xl font-bold '>Register</h1>

                    <input
                        name='name'
                        value={formData.name}
                        onChange={handleChange}
                        className='border-1 py-4 mx-5 w-100 rounded-xl px-4'
                        type="text" placeholder='Name' />

                    <input
                        name='email'
                        value={formData.email}
                        onChange={handleChange}
                        className='border-1 py-4 mx-5 w-100 rounded-xl px-4'
                        type="email" placeholder='Email Addreas' />

                    <input
                        name='password'
                        value={formData.password}
                        onChange={handleChange}
                        className='border-1 py-4 mx-5 w-100 rounded-xl px-4'
                        type="password" placeholder='Password' />

                    <input
                        name='confirmPassword'
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className='border-1 py-4 mx-5 w-100 rounded-xl px-4'
                        type="password" placeholder='Confirm Password' />

                    <button
                        className='border-1 py-4 mx-5 w-100 rounded-xl px-4 bg-black text-white'
                        type='submit'>Register</button>
                </form>
            </div>
        </div>
    )
}

export default Register