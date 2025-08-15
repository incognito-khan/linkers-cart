"use client"

import CartPage from '@/components/cart/cart'
import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/navbar'
import React from 'react'

const page = () => {
  return (
    <div>   
        <Navbar />
        <CartPage />
        <Footer />
    </div>
  )
}

export default page