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

export const ourServices = [
    {
        id:1,
        imageURL:"https://plus.unsplash.com/premium_photo-1663050766828-a43985f4cf6a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YnVzJTIwdHJhdmVsfGVufDB8fDB8fHww"
    },
    {
        id:2,
        imageURL:"https://images.unsplash.com/photo-1634985492556-66aa6f729733?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODR8fHJlbnRhbCUyMHByb3BlcnR5fGVufDB8fDB8fHww"
    },
    {
        id:3,
        imageURL:"https://images.unsplash.com/photo-1520156557489-31c63271fcd4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YWN0aXZpdHl8ZW58MHx8MHx8fDA%3D"
    },
    {
        id:4,
        imageURL:"https://plus.unsplash.com/premium_photo-1661962354730-cda54fa4f9f1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fHBsYW5lfGVufDB8fDB8fHww"
    },
]

export const ourMission = [

    {
        id:1,
        imageURL:"https://images.unsplash.com/photo-1593007791459-4b05e1158229?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FmZXxlbnwwfHwwfHx8MA%3D%3D",
    },
        {
        id:2,
        imageURL:"https://images.unsplash.com/photo-1518281361980-b26bfd556770?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dGltZXxlbnwwfHwwfHx8MA%3D%3D",

    },
    {
        id:3,
        imageURL:"https://plus.unsplash.com/premium_photo-1681589453442-3b383a67fcfb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2F2aW5nc3xlbnwwfHwwfHx8MA%3D%3D",
    },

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