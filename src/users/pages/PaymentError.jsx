import React from 'react'
import Header from '../../common/components/Header'
import Footer from '../../common/components/Footer'
import { Link } from 'react-router-dom'
function PaymentError() {
    return (
        <>
            <Header />
            <div className='grid grid-cols-2 py-20 px-40 justify-center items-center'>
                <div>
                    <h1 className='text-6xl text-red-700'>
                        Sorry!!! Your Payment Is Unsuccessfull !!!
                    </h1>
                    <p className='mt-5 mb-10'>We Appologize for the inconvience caused and apperciate your visit to Bookstore.</p>
                    <Link className='px-4 py-3 bg-blue-600 text-white hover:border hover:border-blue-600 hover:bg-white hover:text-blue-600' to={"/all-books"}>Explore More Books</Link>
                </div>
                <div>
                    <img src='https://i0.wp.com/nrifuture.com/wp-content/uploads/2022/05/comp_3.gif?fit=800%2C600&ssl=1' 
                    className='w-3/4 ms-30' />
                </div>
            </div>

            <Footer />
        </>)
}

export default PaymentError