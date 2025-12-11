import React, { useContext, useEffect, useState } from 'react'
import { FaHome } from "react-icons/fa";
import { PiBooks } from "react-icons/pi";
import { IoIosSettings } from "react-icons/io";
import { FaGraduationCap } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { adminProfileUpdateContext } from '../../context/ContextShare';
import SERVERURL from '../../services/serverURL';
function AdminSidebar() {
    const [adminName, setAdminName] = useState("")
    const [existingProfile, setExistingProfile] = useState("")
    const { adminProfileUpdateStatus } = useContext(adminProfileUpdateContext)
    useEffect(() => {
        setAdminName(JSON.parse(sessionStorage.getItem("existingUser")).username)
        setExistingProfile(JSON.parse(sessionStorage.getItem("existingUser")).profile)

    }, [adminProfileUpdateStatus])
    return (
        <>
            <div className='bg-gray-300 w-full md:min-h-screen flex items-center flex-col'>
                <div className='my-10'>
                    <img src={existingProfile == "" ? 'https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg'
                        : `${SERVERURL}/imageuploads/${existingProfile}`}
                        style={{ width: "150px", height: "150px", borderRadius: "50%" }} />
                </div>
                <h1 className='text-2xl mb-10'>{adminName}</h1>
                <div className='mb-10'>
                    <div className='flex mb-4'>
                        {/* <input type='radio' id='home' readOnly /> */}
                        <Link to={"/admin-home"}> <label htmlFor='home' className='flex ms-3'><FaHome className='mt-1 me-1' />Home</label></Link>
                    </div>
                    <div className='flex mb-4'>
                        {/* <input type='radio' id='books' readOnly /> */}
                        <Link to={"/admin-books"}> <label htmlFor='books' className='flex ms-3'><PiBooks className='mt-1 me-1' />Books</label></Link>
                    </div>
                    <div className='flex mb-4'>
                        {/* <input type='radio' id='careers' readOnly /> */}
                        <Link to={"/admin-careers"} > <label htmlFor='careers' className='flex ms-3'><FaGraduationCap className='mt-1 me-1' />Carrers</label></Link>
                    </div>
                    <div className='flex mb-4'>
                        {/* <input type='radio' id='settings' readOnly /> */}
                        <Link to={"/admin-settings"}>  <label htmlFor='settings' className='flex ms-3'><IoIosSettings className='mt-1 me-1' />Settings</label></Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AdminSidebar