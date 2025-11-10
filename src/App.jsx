import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Landing from './pages/Landing'
import Products from './pages/Products'
import Cart from './pages/Cart'

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/products" element={<><Header/><Products/></>} />
        <Route path="/cart" element={<><Header/><Cart/></>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
