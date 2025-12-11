import React, { useContext } from 'react'
import { FaPowerOff } from "react-icons/fa";
import { userAuthContext } from '../../context/AuthContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
function AdminHeader() {
  const { setAuthorisedUser } = useContext(userAuthContext)
  const navigate = useNavigate()
  const logout = () => {
    sessionStorage.clear()
    toast.success("Logout Successfully")
    setAuthorisedUser(false)
    navigate("/login")
  }
  return (
    <>
      <nav className="flex items-center px-5 py-3">
        {/*logo */}
        <div className='flex items-center'>
          <img width={"70px"} height={"70px"} src='https://clipart-library.com/2023/360_F_53734293_rs3bkrl9n1EJZBj2CdogkmeF6W5aOhy5.jpg' />
          <h1 className='font-bold text-2xl ms-4'>BOOKSTORE</h1>
        </div>

        {/*login */}
        <div className='ms-auto'>
          <button onClick={logout} className='flex justify-between items-center border border-black rounded px-3 py-2 ms-3 
                    hover:bg-black hover:text-white'><FaPowerOff className='me-3' />Logout</button>

        </div>

      </nav>
    </>
  )
}

export default AdminHeader