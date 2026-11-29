import axios from "axios";
import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

    const [isLogin, setIsLogin] = useState(null);

    useEffect(() => {

        axios.get(
            "http://localhost:3000/api/auth/admin/profile",
            {
                withCredentials: true
            }
        )
           .then((response) => {

        console.log("Backend se response:", response.data);

        setIsLogin(true);
        })
        .catch(() => {
            setIsLogin(false);
        });

    }, []);

    if (isLogin === null) {
        return <h1>Loading...</h1>;
    }

    if (!isLogin) {
        return <Navigate to="/login" />;
    }

    return children;
}

export default ProtectedRoute;