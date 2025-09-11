import axios from "axios"
const baseURL = import.meta.env.VITE_BASE_URL

//handles user favorite services interaction with the DB

export const addFavorite = async ({serviceID,jwtToken}) => {
    const response = await axios.put(`${baseURL}/protected/services/favorites/add-favorite/${serviceID}`,{},{headers:{Authorization:jwtToken}})
    return response
}

export const getFavorites = async ({jwtToken}) => {
    const response = await axios.get(`${baseURL}/protected/services/favorites/get-favorites`,{headers:{Authorization:jwtToken}})
    return response
}

export const deleteFavorite = async ({serviceID,jwtToken}) => {
    const response = axios.delete(`${baseURL}/protected/services/favorites/deleteFavorite/${serviceID}`,{headers:{Authorization:jwtToken}})
    return response

}