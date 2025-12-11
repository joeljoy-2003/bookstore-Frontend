import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <>
      <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center px-4">
        <h1 className="text-5xl font-extrabold text-gray-900">Page Not Found..!</h1>
        
        <p className="text-sm text-gray-500 mt-2">
          <img className='w-85' src='https://assets.dochipo.com/editor/animations/404-error/7b0e030f-567e-4417-94bb-bc462d5f630c.gif' />
        </p>
        <p>
         <Link to={"/"}> <button className=' mx-5 p-3 rounded-5 border-2 border-danger rounded '>Back To Home</button></Link>
        </p>
      </div>
    </>
  )
}

export default Pnf
