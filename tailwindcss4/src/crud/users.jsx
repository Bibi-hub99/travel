//stores functions for interacting with user Accounts including creating and changing details
import axios from "axios"
const baseURL = import.meta.env.VITE_BASE_URL

export const createClientAccount = async({email,password,accountType})=>{
    const response = axios.post(`${baseURL}/accounts/account/register`,{email,password,accountType})
    return response
}

export const createServiceAccount = async({firstNames,surname,telephone,email,password,accountType,id_number,gender}) => {
    const response = axios.post(`${baseURL}/accounts/account/register`,{firstNames,surname,telephone,email,password,accountType,id_number,gender})
    return response
}

export const accountLogin = async({email,password}) => {
    const response = await axios.post(`${baseURL}/accounts/account/login`,{email,password})
    return response
}

export const findAccountType = async(jwtToken) => {
    const response = await axios.get(`${baseURL}/protected/accounts/account/accountType`,{headers:{Authorization:jwtToken}})
    return response
}

export const getProfileInformation = async(jwtToken) => {
    const response = await axios.get(`${baseURL}/protected/accounts/account/profile-information`,{headers:{Authorization:jwtToken}})
    return response
}

export const updateInformation = async ({jwtToken,...updateObj}) => {
    const response = await axios.put(`${baseURL}/protected/accounts/account/update-information`,{...updateObj},{headers:{Authorization:jwtToken}})
    return response
}

export const forgotPassword = async (email) => {
    const response = await axios.post(`${baseURL}/accounts/account/forgot-password`,{email})
    return response

}

export const verifyOtp = async (id,otp) => {
    const response = await axios.put(`${baseURL}/accounts/account/verify-otp`,{id,otp})
    return response
}

export const updatePassword = async ({password,confirm_password,userID}) => {
    const response = await axios.put(`${baseURL}/accounts/account/update-password`,{password,confirm_password,userID})
    return response
}

//prioritizes code reusability we user fieldname for dynamically updating a field in a document in a collection
export const updateCredentials = async({name,value,jwtToken}) => {
    const response = await axios.put(`${baseURL}/protected/accounts/account/update-credential`,{name,value},{headers:{Authorization:jwtToken}})
    return response
}