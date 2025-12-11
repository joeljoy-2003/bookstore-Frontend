import React, { useState, useEffect } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import { approveBookStatusAPI, gatAllUsersAPI, getAllBooksAdminAPI } from '../../services/allAPI'

function AdminBook() {

  const [bookListStatus, setBookListStatus] = useState(true)
  const [userListStatus, setUserListStatus] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [token, setToken] = useState("")
  const [allusers, setAllUsers] = useState([])

  // Fetch all books
  const getAllBooks = async () => {
    try {
      const result = await getAllBooksAdminAPI()
      console.log(result);
      if (result.status == 200) {
        setAllBooks(result.data)
      }
    } catch (error) {
      console.log(error);
    }
  }

  // Approve Book
  const approveBook = async (id) => {
    console.log(id);
    try {
      const result = await approveBookStatusAPI(id)
      console.log(result);
      getAllBooks()
    } catch (error) {
      console.log(error);
    }
  }

  // Fetch all users
  const getAllUsers = async () => {
    try {
      // reqheader
      const reqHeader = {
        "Authorization": `Bearer ${token}`
      }
      const result = await gatAllUsersAPI(reqHeader)
      console.log(result);
      if (result.status == 200) {
        setAllUsers(result.data)
      }
    } catch (error) {
      console.log(error);
    }
  }

  // RUN ON COMPONENT LOAD
  useEffect(() => {
    getAllBooks()
    if (sessionStorage.getItem("token")) {
      setToken(sessionStorage.getItem("token"))
    }

  }, [])

  return (
    <>
      <AdminHeader />

      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <AdminSidebar />
        </div>

        <div className='col-span-4 p-10'>
          <h1 className='text-center text-3xl font-bold'>All Books</h1>

          {/* Tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p
              onClick={() => { setUserListStatus(false); setBookListStatus(true); }}
              className={bookListStatus ? "text-blue-500 p-4 border-t border-r border-l border-gray-200 cursor-pointer" : "p-4 border-b border-gray-200 cursor-pointer"}>
              Book List
            </p>
            <p
              onClick={() => {
                setUserListStatus(true);
                setBookListStatus(false);
                getAllUsers()

              }}
              className={userListStatus ? "text-blue-500 p-4 border-t border-l border-gray-200 cursor-pointer" : "p-4 border-b border-gray-200 cursor-pointer"}>
              Users
            </p>
          </div>

          {/* BOOK LIST */}
          {bookListStatus &&
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
              {allBooks?.length > 0 ? (
                allBooks.map((book, index) => (
                  <div key={index} className='shadow-lg bg-white rounded-xl p-4'>
                    <img width="100%" height="300px" src={book.imageURL} alt="" />

                    <div className='flex flex-col text-center mt-4'>
                      <p className='font-semibold text-gray-800'>{book.title}</p>
                      <p className='font-semibold text-gray-800'>{book.author}</p>
                      <p className='font-semibold text-gray-800'>₹{book.dprice}</p>

                      {book.status === "pending" && (
                        <button
                          onClick={() => approveBook(book._id)}
                          className='w-full mt-4 p-3 rounded bg-green-700 text-white hover:bg-white hover:text-green-700 hover:border-green-600 border'>
                          Approve
                        </button>
                      )}

                      {book.status === "approved" && (
                        <div className='w-full flex justify-end'>
                          <img
                            src="https://cdn.prod.website-files.com/6052fada80dbb64b8dcf5ff6/608908f4d3b1f6796e850d32_check.png"
                            style={{ width: "50px", borderRadius: "50%" }}
                            alt="approved"
                          />
                        </div>
                      )}
                    </div>

                  </div>
                ))
              ) : (
                <p className='text-red font-semibold text-gray-800'>No Books Available</p>
              )}
            </div>
          }

          {/* USER LIST */}
          {userListStatus &&
            <div className='md:grid grid-cols-3 w-full my-5'>
              {allusers?.length > 0 ? (
                allusers.map((user, index) => (
                  <div key={index} className='shadow rounded p-2 m-2 bg-gray-200'>
                    <p className='text-red-700 font-bold'>ID : {user._id}</p>
                    <div className='flex items-center mt-3'>
                      <img width={"80px"} height={"80px"} style={{ borderRadius: "50%" }}
                        src={
                          user.profile ? `http://localhost:3000/imageuploads/${user.profile}`
                            :
                            "https://static.vecteezy.com/system/resources/previews/046/409/821/non_2x/avatar-profile-icon-in-flat-style-male-user-profile-illustration-on-isolated-background-man-profile-sign-business-concept-vector.jpg"}
                        alt="profile" />
                      <div className='flex flex-col ml-3 w-full'>
                        <p className='text-blue-800 text-lg font-bold'>{user.username}</p>
                        <p>{user.email}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p>No Users Available</p>
              )}

            </div>
          }
        </div>
      </div>
    </>
  )
}

export default AdminBook
