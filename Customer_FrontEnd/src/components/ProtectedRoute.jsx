import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom';

function ProtectedRoute({children}) {
   const [loading, setLoading] = useState(true);
   const [isauth, setIsAuth] = useState(false);

  useEffect( ()=>{
    const loginCheck = async ()=>{
        try{
            const response = await axios.get("http://localhost:3000/api/auth/check-auth",{
                withCredentials : true
            }
        );
        if(response.data.success){
            setIsAuth(true);
        }
        } catch(error){
            setIsAuth(false);
        }

        finally{
            setLoading(false);
        }
    };

    loginCheck();
  }, []);
  
  if(loading){
    return <h1>Loading</h1>
  }

  return isauth ? children : <Navigate to='/login' />


}

export default ProtectedRoute