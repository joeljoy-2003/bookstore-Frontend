import React, { useState } from 'react'
import Header from '../../common/components/Header'
import Footer from '../../common/components/Footer'
import { FaArrowUpRightFromSquare, FaLocationDot } from 'react-icons/fa6'

function Careers() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <Header />
      <div className='md:px-40 p-5'>
        <div className='text-center my-5'>
          <h1 className='text-3xl font-bold mb-5'>Careers</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum et perspiciatis fugit provident quod tenetur nisi quisquam reiciendis ab eos molestias voluptates optio,
            corrupti nesciunt. Dolorem accusamus sed rem eligendi?
          </p>
        </div>
        <div className='my-10'>
          <h1 className='text-2xl font-bold'>Current Openings</h1>
          <div className='flex my-10 justify-center items-center'>
            <input type='text' className='p-2 border border-gray-200 text-black w-96 placeholder-gray-500' placeholder='Search by title' />
            <button className='bg-blue-900 text-white p-2 hover:bg-white hover:text-blue-900 hover:border hover:border-blue-800'>
              Search
            </button>
          </div>
        </div>
        <div className='border border-gray-200 p-5 shadow my-5'>
          <div className='flex mb-5'>
            <div className='w-full'>
              <h1 className='text-xl font-semibold'>FrontEnd Developer</h1>
              <hr />
            </div>
            <button onClick={() => setIsModalOpen(true)} className='bg-blue-900 text-white p-3 ms-5 flex items-center rounded hover:bg-white hover:text-blue-900 hover:border hover:border-blue-800'>
              Apply<FaArrowUpRightFromSquare className='ms-2' />
            </button>
          </div>
          <p className='flex items-center'>
            <FaLocationDot className='me-2 mt-1 text-blue-700' /> Kochi
          </p>
          <p className='flex'>Salary : 20000 - 30000 / month</p>
          <p className='text-lg my-2'>Job Type : Full Time</p>
          <p className='text-lg my-2'>Qualification : BSC.CS</p>
          <p className='text-lg my-2'>Experience : 1-2 yr</p>
          <p className='text-lg my-2 text-justify'>
            Description : Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia aut nisi quidem atque nostrum ex dicta, corporis
            vero doloribus possimus dolore, a obcaecati vitae, inventore id reprehenderit cum harum quo.
          </p>
        </div>
      </div>
      {isModalOpen && (
        <div className='fixed inset-0 bg-gray-500/75 flex justify-center items-center z-50'>
          <div className='bg-white rounded-md w-[90%] md:w-[500px] shadow-lg'>
            <div className='bg-gray-800 text-white flex justify-between items-center px-4 py-3 rounded-t-md'>
              <h2 className='text-lg font-semibold'>Application Form</h2>
              <button onClick={() => setIsModalOpen(false)} className='text-white text-lg font-bold hover:text-gray-400'> X</button>
            </div>
            <form className='p-5'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <input type='text' placeholder='Full Name' className='border border-gray-300 p-2 rounded w-full' />
                <input type='text' placeholder='Qualification' className='border border-gray-300 p-2 rounded w-full' />
                <input type='email' placeholder='Email Id' className='border border-gray-300 p-2 rounded w-full' />
                <input type='text' placeholder='Phone' className='border border-gray-300 p-2 rounded w-full' />
              </div>
              <textarea placeholder='Cover Letter' className='border border-gray-300 p-2 rounded w-full mt-4 h-24 resize-none'></textarea>
              <div className='mt-4'>
                <label className='block text-gray-700 mb-2'>Upload Resume:</label>
                <input type='file'  className='border border-gray-300 p-2 rounded w-full' />
              </div>
              <div className='flex justify-center mt-6 gap-4'>
                <button type='button' className='bg-yellow-600 text-white px-6 py-2 rounded hover:bg-yellow-600'>Reset</button>
                <button type='button' className='bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700'> Submit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </>
  )
}

export default Careers
