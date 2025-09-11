//custom middleware for authenticating and authorizing the frontend
import { isLoggedIn } from "../utils/auth"

const clientUI = [
    "/client-account",
    "/client-account/security",
    "/client-account/history"
]

const providerUI = [
    "/service-provider",
    "/service-provider/my-services",
    "/service-provider/bookings",
    "/service-provider/profile",
    "/service-provider/my-services/view",
    "/service-provider/my-services/add-service"
]

//takes location.pathname of useLocation as argument and compare it to the array elements
export const isLoggedClient = (location,accountType,expIn,callback,redirectLink) => {

    const isMatching = clientUI.some((each) => each === location)

    if(isMatching){

        if(isLoggedIn(expIn) && accountType === "client"){
            return true
        }
        return callback(redirectLink)

    }else{
        return
    }
    

}

export const isLoggedServicer = (location,accountType,expIn,callback,redirectLink) => {
    console.log(location)
    const isMatching = providerUI.some((each) => each === location)

    if(isMatching){

        if(isLoggedIn(expIn) && accountType === "service_provider"){
            return true
        }
        return callback(redirectLink)
    }else{
        return 
    }

}