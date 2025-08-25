import axios from "axios"
const baseURL = import.meta.env.VITE_BASE_URL

//handles user favorite services interaction with the DB

export const addFavorite = async ({serviceID,jwtToken}) => {
    const response = await axios.put(`${baseURL}/protected/services/favorites/add-favorite/${serviceID}`,{},{headers:{Authorization:jwtToken}})
    return response
}
