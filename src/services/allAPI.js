
import commonAPI from "./commonAPI"
import SERVERURL from "./serverURL"

// register
export const registerAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/register`, reqBody)
}

// login
export const loginAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/login`, reqBody)
}

// google Login
export const googleLoginAPI = async (reqBody) => {
    return await commonAPI("POST", `${SERVERURL}/google-login`, reqBody)
}

// get home book
export const getHomeBookAPI = async () => {
    return await commonAPI("GET", `${SERVERURL}/home-books`)
}

//-------------- user -----------------

// add book
export const addBookAPI = async (reqBody, reqHeader) => {
    return await commonAPI("POST", `${SERVERURL}/add-book`, reqBody, reqHeader)
}

// get all books
export const getAllBookAPI = async (reqHeader, searchKey) => {
    return await commonAPI("GET", `${SERVERURL}/all-books?search=${searchKey}`, {}, reqHeader)
}

// get a book
export const getABookAPI = async (bookid, reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/view-books/${bookid}`, {}, reqHeader)
}


// get user added book
export const getUserBookAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/userbooks`, {}, reqHeader)
}

// delete user added book
export const deleteUserAddedBookAPI = async (id) => {
    return await commonAPI("DELETE", `${SERVERURL}/delete-book/${id}`)
}

// GET userBroughtBookApi
export const getUserBroughtBookAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/user-brought-book`, {}, reqHeader)
}

// update User profile
export const updateUserProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${SERVERURL}/update-user-profile`, reqBody, reqHeader)
}

// make-payment  - called viewBook when buy button clicked
export const makePaymentAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${SERVERURL}/make-payment`, reqBody, reqHeader)
}


// =============== ADMIN =================

//get all book in admin
export const getAllBooksAdminAPI = async () => {
    return await commonAPI("GET", `${SERVERURL}/get-allbooks`)
}

// approve book status
export const approveBookStatusAPI = async (id) => {
    return await commonAPI("PUT", `${SERVERURL}/update-book/${id}`)
}

//get all users in admin
export const gatAllUsersAPI = async (reqHeader) => {
    return await commonAPI("GET", `${SERVERURL}/get-allusers`, {}, reqHeader)
}

//update admin profile
export const updateAdminProfileAPI = async (reqBody, reqHeader) => {
    return await commonAPI("PUT", `${SERVERURL}/update-admin-profile`, reqBody, reqHeader)
}
