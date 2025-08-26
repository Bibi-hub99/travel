//handles requests and responses for booking page

import axios from "axios"
import {defer} from "react-router-dom"
const baseURL = import.meta.env.VITE_BASE_URL

const jwtToken = JSON.parse(localStorage.getItem("jwtToken"))

export const findServices = async()=>{
    const services = axios.get(`${baseURL}/services?skip=${0}&limit=${2}`)
    return defer({services:services})
}

//handles pagination logic for the all services page of a website
export const paginateServices = async ({skip,limit}) => {
    const services = axios.get(`${baseURL}/services?skip=${skip}&limit=${limit}`)
    return services
}
//handles filtering by category logic and also applies pagination
export const findByCategory = async(searchTerm,category,skip,limit)=>{
    const services = axios.get(`${baseURL}/services/categories?searchTerm=${searchTerm}&category=${category}&skip=${skip}&limit=${limit}`)
    return services
}

export const searchService = async(searchTerm,category) => {
    const services = axios.get(`${baseURL}/services/search?searchTerm=${searchTerm}&category=${category}`)
    return services
}

export const findSingleService = async(serviceID) => {
    const service = axios.get(`${baseURL}/services/service/${serviceID}`)
    return service
}

export const bookService = async(serviceID,token) => {
    const service = axios.get(`${baseURL}/protected/booking/service/${serviceID}?token=${token}`,{headers:{Authorization:token}})
    return service
}

export const makeBooking = async({serviceID,jwtToken,...bookingInfo}) => {

    //handles booking initiating and does it dynamically if it is an apartment booking or activity booking then
    //we add check in and check out date otherwise we do not we send an empty object

    const bookingObj = {}

    if(bookingInfo.check_in_date){
        bookingObj.check_in_date = bookingInfo.check_in_date,
        bookingObj.check_out_date = bookingInfo.check_out_date

    }

    const response = axios.put(`${baseURL}/protected/booking/service/${serviceID}`,{...bookingInfo},{headers:{Authorization:jwtToken}})
    return response
}


export const findServiceBookings = async ({jwtToken}) => {

    try{
        const response = axios.get(`${baseURL}/protected/bookings/services`,{headers:{Authorization:jwtToken}})
        return response
    }catch(err){
        console.log(err)
    }

}