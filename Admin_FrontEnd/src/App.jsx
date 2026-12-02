import React from 'react'
import Login from './Components/Login'
import Register from './Components/Register'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Dashboard from './Components/Dashboard'
import ProductUpload from './Components/ProductUpload'
import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./Components/ProtectedRoute";
function App() {
  return (
    <div>
      <Navbar />

      <Routes>
      <Route path='/' element={<Navigate to="/login" replace />} />
        <Route path='login' element={<Login />} />
        <Route path='register' element={<Register />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path='products' element={<ProductUpload />} />
      </Routes>

    </div>
  )
}

export default App