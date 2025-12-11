import React, { useEffect, useState } from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { FaRegUser } from "react-icons/fa";
import { IoMdMenu } from "react-icons/io";
import { useContext } from 'react';
import { userProfileUpdateContext } from '../../context/ContextShare';
import SERVERURL from '../../services/serverURL';
import { toast } from 'react-toastify';
import { userAuthContext } from '../../context/AuthContext';

function Header() {
    const [listStatus, setListStatus] = useState(false)
    const [dropdownStatus, setdropdownStatus] = useState(false)
    const [token, setToken] = useState("")
    const [username, setUsername] = useState("")
    const [userProfile, setUserProfile] = useState("")
    const { userProfileUpdateStatus } = useContext(userProfileUpdateContext)
    //  console.log(token);
    //  console.log(username);

    const navigate = useNavigate()
    const logout = () => {
        sessionStorage.clear()
        toast.success("Logout Successfully")
        setAuthorisedUser(false)
        navigate("/login")
    }
  const { setAuthorisedUser } = useContext(userAuthContext)

    console.log(userProfile);

    useEffect(() => {
        if (sessionStorage.getItem("token")) {
            setToken(sessionStorage.getItem("token"))
        }
        if (sessionStorage.getItem('existingUser')) {
            const name = JSON.parse(sessionStorage.getItem("existingUser"))
            setUsername(name.username)
            const existingProfile = JSON.parse(sessionStorage.getItem("existingUser"))
            setUserProfile(existingProfile.profile)
        }
    }, [userProfileUpdateStatus])

    return (
        <>
            <div className="grid grid-cols-3 p-3 bg-white shadow-sm">
                {/*logo */}
                <div className='flex items-center'>
                    <img width={"70px"} height={"70px"}
                        src='https://clipart-library.com/2023/360_F_53734293_rs3bkrl9n1EJZBj2CdogkmeF6W5aOhy5.jpg' />
                    <h1 className='font-bold text-2xl ms-2 md:hidden'>BOOKSTORE</h1>
                </div>
                {/*title */}
                <div className='md:flex justify-center items-center hidden'>
                    <h1 className='text-3xl font-bold'>BOOKSTORE</h1>
                </div>
                {/*login */}
                <div className='md:flex justify-end items-center hidden'>
                    <FaInstagram className='me-3 text-2xl' />
                    <FaTwitter className='me-3 text-2xl' />
                    <FaFacebook className='me-3 text-2xl' />
                    {!token ?
                        <Link to="/login"><button className='flex justify-between items-center border border-black rounded px-3 py-2 ms-3 
                    hover:bg-black hover:text-white'><FaRegUser className='me-3' />Login</button></Link>
                        :
                        <div className='relative inline-block text-left'>
                            <button onClick={() => setdropdownStatus(!dropdownStatus)}
                                className='w-full flex items-center bg-white px-3 py-2 shadow-xs hover:bg-gray-200' >
                                <img src={userProfile == "" ? "https://static.vecteezy.com/system/resources/previews/019/879/186/non_2x/user-icon-on-transparent-background-free-png.png"
                                    : userProfile.startsWith("https") ? userProfile : `${SERVERURL}/imageuploads/${userProfile}`
                                }
                                    width={"50px"} height={"50px"} style={{ borderRadius: "50%" }} alt='' />
                                <p className='ms-2'>{username}</p>
                            </button>
                            {dropdownStatus &&
                                <div className='absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg'>
                                    <Link to={"/profile"}>  <button className='block px-4 py-2 text-sm text-gray-70 '>Profile</button></Link>
                                    <button onClick={logout} className='block px-4 py-2 text-sm text-gray-70 '>Logout</button>
                                </div>}
                        </div>
                    }
                </div>
            </div>
            
            <nav className=' w-full bg-gray-900 text-white p-3 md:flex justify-center items-center'>
                <div className='flex justify-between items-center md:hidden'>
                    <button onClick={() => setListStatus(!listStatus)}><IoMdMenu className='text-2xl' /></button>
                    <Link to={"/login"}><button className='flex justify-between items-center border border-black rounded px-3 py-2 ms-3 
                    hover:bg-black hover:text-white'><FaRegUser className='me-2' />Login</button></Link>
                </div>

                <ul className={listStatus ? 'flex flex-col' : ' md:flex justify-center items-center hidden'}>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={"/"} >Home</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={"/all-books"} >Books</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={"/careers"} >Careers</Link></li>
                    <li className='md:mx-4 mt-3 md:mt-0'><Link to={"/contact"} >Contact</Link></li>

                </ul>

            </nav>
        </>
    )
}

export default Header