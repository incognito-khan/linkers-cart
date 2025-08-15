import Footer from '@/components/layout/Footer'
import Navbar from '@/components/layout/navbar'
import React from 'react'
import WishlistPage from '@/components/wishlist/wishlist'

const Wishlist = () => {
    return (
        <div>
            <Navbar />
            <WishlistPage />
            <Footer />
        </div>
    )
}

export default Wishlist