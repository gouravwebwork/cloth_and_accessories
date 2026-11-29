import axios from 'axios'
import React from 'react'
import { useNavigate } from 'react-router-dom';

function Logout() {

    const Navigate = useNavigate();
    const handleLogout = async () => {
        try {
           const response = await axios.get("http://localhost:3000/api/auth/logout", {
                withCredentials: true,
            });
            console.log(response.data);
            if(response.data.success){
                Navigate('/');
            }
            
        } catch(error){
            console.log(error);
        };
 
}
    return (
        <div>
            <button
                onClick={handleLogout}
            className='bg-yellow-600 px-5 py-2 rounded-full my-2'
            >Logout
            </button>
        </div>
    )
}

export default Logout