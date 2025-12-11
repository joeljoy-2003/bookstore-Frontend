import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
function Footer() {
    return (
        <>
            <div className="md:grid grid-cols-3 md:gap-9 bg-gray-900 text-white p-10">
                <div>
                    <h3 className='font-bold'>About Us</h3>
                    <p className='text-justify mt-3'>A haven for book lovers, our store is filled with the comforting scent of aged
                        paper and new prints. Find your next great read nestled among shelves packed with classics, bestsellers, and
                        hidden gems.</p>
                </div>
                <div>
                    <h3 className='font-bold'>NEWSLETTER</h3>
                    <p className='my-5'>Stay Updated With Latest Trends</p>
                    <div className='flex'>
                        <input type='text' placeholder='Email-id' className='p-2 bg-white placeholder-gray-500' />
                        <button className='bg-yellow-400 p-3'><FaArrowRight /></button>
                    </div>
                </div>
                <div>
                    <h3 className='font-bold'>Follow Us</h3>
                    <p className='my-5'>Let Us Be Social..</p>
                    <div className='flex mt-4'>
                        <FaInstagram className='me-3 text-2xl' />
                        <FaTwitter className='me-3 text-2xl' />
                        <FaFacebook className='me-3 text-2xl' />
                        <FaLinkedin className='me-3 text-2xl' />


                    </div>
                </div>
            </div>
            <div className='bg-black p-3 text-center text-white'>
                <p>
                    Copyright @ 2025 All Rights reserved | This website is made with &#9829; by JOEL JOY | Luminar Technloab
                </p>

            </div>
        </>
    )
}

export default Footer