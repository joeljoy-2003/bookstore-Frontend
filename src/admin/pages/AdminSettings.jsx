import React, { useContext, useEffect, useState } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { toast } from 'react-toastify'
import { updateAdminProfileAPI } from '../../services/allAPI'
import SERVERURL from '../../services/serverURL'
import { adminProfileUpdateContext } from '../../context/ContextShare'


function AdminSettings() {
  const [token, setToken] = useState("")
  const [adminDetails, setAdminDetails] = useState({
    username: "",
    password: "",
    confirmPassword: "",
    profile: "",
  })

  const [existingProfile, setExistingProfile] = useState("")
  const [preview, setPreview] = useState("")
  const { setAdminProfileUpdateStatus } = useContext(adminProfileUpdateContext)

  console.log(adminDetails);
  console.log(existingProfile);

  const handleReset = () => {
    let user = JSON.parse(sessionStorage.getItem("existingUser"))
    setAdminDetails({ ...adminDetails, username: user.username, password: user.password, confirmPassword: user.password })
    setExistingProfile(user.profile)
    setPreview("")
  }

  const handleFile = (e) => {
    setAdminDetails({ ...adminDetails, profile: e.target.files[0] })
    setPreview(URL.createObjectURL(e.target.files[0]))
  }

  const handleSubmit = async () => {
    const { username, password, confirmPassword } = adminDetails
    if (!username || !password || !confirmPassword) {
      toast.info(`Fill Details Completely`)
    } else {
      if (password != confirmPassword) {
        toast.warning(`Password is Missmatching`)
      } else {
        // reqheader
        const reqHeader = {
          "Authorization": `Bearer ${token}`
        }
        if (preview) {
          const reqBody = new FormData()
          for (let key in adminDetails) {
            reqBody.append(key, adminDetails[key])
          }
          const result = await updateAdminProfileAPI(reqBody, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success(`Profile Updated Successfully`)
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          } else {
            toast.error(`Something went wrong`)
          }

        } else {
          const result = await updateAdminProfileAPI({ username, password, profile: existingProfile }, reqHeader)
          console.log(result);
          if (result.status == 200) {
            toast.success(`Profile Updated Successfully`)
            sessionStorage.setItem("existingUser", JSON.stringify(result.data))
            setAdminProfileUpdateStatus(result)
          } else {
            toast.error(`Something went wrong`)
          }
        }
      }
    }
  }

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
      let user = JSON.parse(sessionStorage.getItem("existingUser"))
      setAdminDetails({ ...adminDetails, username: user.username, password: user.password, confirmPassword: user.password })
      setExistingProfile(user.profile)

    }
  }, [])

  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-[1fr_4fr]'>
        <div>
          <AdminSidebar />
        </div>
        <div className='p-4'>
          <h1 className='text-3xl text-center my-10 font-semibold'>Settings</h1>
          <div className='md:grid grid-cols-2 mt-10'>
            <div className='md:px-10 px-5'>
              <p className='text-justify'>Books play a vital role in sharing knowledge, stories, and ideas, helping
                readers learn, reflect, and explore different perspectives. A bookstore is a welcoming space that brings
                books and readers together by offering a diverse and carefully selected collection, creating an environment that
                encourages curiosity, learning, and a lasting love for reading.</p>
              <p className='text-justify mt-10'>
                Books are gateways to knowledge, creativity, and personal growth, allowing readers to explore
                new ideas, stories, and perspectives across genres and cultures. A bookstore is more than a place to buy
                books—it is a hub for learning and imagination, offering a thoughtfully curated collection that inspires curiosity, supports education,
                and fosters a strong reading culture within the community.</p>
            </div>
            <div className='md:px-10 px-5'>
              <form className='bg-blue-200 md:p-10 p-5 rounded my-10 md:my-0'>
                <div className='flex justify-center items-center my-10'>
                  <label htmlFor='editUserProfile'>
                    <input onChange={(e) => handleFile(e)} type='file' id='editUserProfile' style={{ display: "none" }} />
                    {existingProfile == "" ?
                      <img src={preview ? preview : 'https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg'}
                        style={{ width: "170px", height: "170px", borderRadius: "50%" }} />
                      :
                      <img src={preview ? preview : `${SERVERURL}/imageuploads/${existingProfile}`}
                        style={{ width: "170px", height: "170px", borderRadius: "50%" }} />
                    }
                  </label>
                </div>
                <div className='mb-3'>
                  <label htmlFor=''>UserName</label>
                  <input value={adminDetails?.username} onChange={(e) => setAdminDetails({ ...adminDetails, username: e.target.value })} type='text' placeholder='Username' className='rouded w-full bg-white p-2 mt-2' />
                </div>
                <div className='mb-3'>
                  <label htmlFor=''>Password</label>
                  <input value={adminDetails?.password} onChange={(e) => setAdminDetails({ ...adminDetails, password: e.target.value })} type='text' placeholder='Password' className='rouded w-full bg-white p-2  mt-2' />
                </div>
                <div className='mb-3'>
                  <label htmlFor=''>Confirm Password</label>
                  <input value={adminDetails?.confirmPassword} onChange={(e) => setAdminDetails({ ...adminDetails, confirmPassword: e.target.value })} type='text' placeholder='Confirm Password' className='rouded w-full bg-white p-2  mt-2' />
                </div>
                <div className='flex justify-between mt-10'>
                  <button onClick={handleReset} type='button' className='bg-green-700 text-white p-4 w-1/2 hover:border hover:border-green-700 hover:text-green-700 hover:bg-white'>Reset</button>
                  <button onClick={handleSubmit} type='button' className='bg-orange-700 text-white p-4 w-1/2 hover:border hover:border-orange-700 hover:text-orange-700 hover:bg-white ms-3'>Update</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

    </>
  )
}

export default AdminSettings