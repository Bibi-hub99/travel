const PK_TEST = import.meta.env.VITE_PK_TEST

import {bookService,makeBooking} from "../crud/booking"
import {isLoggedIn} from "../utils/auth"
import {useEffect,useState} from "react"
import {useParams,useNavigate,Navigate,useSearchParams} from "react-router-dom"
import StayForm from "../components/stayForm"
import TransForm from "../components/transportForm"
import {useMyContext} from "../context/context"
import {loadStripe} from "@stripe/stripe-js"
import moment from "moment"

function BookingService(){

    const [value,jwtToken,setJwtToken,expIn,setExpIn] = useMyContext()

    const {serviceID} = useParams()
    const [searchParams,setSearchParams] = useSearchParams()
    const [service,setService] = useState({})
    const [isLoaded,setIsLoaded] = useState(false)
    const [bookingInfo,setBookingInfo] = useState({
        check_in_date:"",
        check_out_date:""
    })//handles booking info like check in and checkout date for apartment
    const [flashBang,setFlashBang] = useState(false)

    const todayDate = new Date()
    const maxDate = `${todayDate.getFullYear()}-${todayDate.getMonth() + 1}-${todayDate.getDate() + 1}`

    const minDateLogic = todayDate.getMonth() < 9 ? `0${todayDate.getMonth() + 1}`:`${todayDate.getMonth() + 1}`

    const minDateCheckIn = `${todayDate.getFullYear()}-${minDateLogic}-${todayDate.getDate()}`
    const minDateCheckOut = `${todayDate.getFullYear()}-${minDateLogic}-${todayDate.getDate() + 1}`


    const navigate = useNavigate()

    useEffect(()=>{


        const findService = async(serviceID,token)=>{
            try{
            const {data} = await bookService(serviceID,token)
            console.log(data)
            setService(data.service)
            setIsLoaded(true)
            }catch(err){
                if(err.status == "401"){
                    navigate('/login?redirect=true')
                }else if(err.status == "403"){
                    navigate('/login?redirect=true')
                }
               console.log(err.message + ' error')
            }
        }

        findService(serviceID,jwtToken)

    },[serviceID])

    const monthDiff = Math.abs(new Date(bookingInfo.check_in_date) - new Date(bookingInfo.check_out_date))
    const daysDiff = Math.floor(monthDiff / (1000 * 60 * 60 * 24))

    const totalPrice = !isNaN(daysDiff) ? service.price * daysDiff : service.price

    /*if(!isLoggedIn(expIn)){
        return (
            <Navigate to={'../login'}/>
        )
    }*/

    const makeABooking = async () => {

        try{


            const stripe = await loadStripe(PK_TEST)
            const {data} = await makeBooking({serviceID,jwtToken,...bookingInfo})

            if(data.success !== "false" && data.success !== false){
                    
                const payment = stripe.redirectToCheckout({
                    sessionId:data.session.id  
                })

            }else{
                console.log(data.message)
            }


        }catch(err){
            console.log(err)
        }

    }

    const handleChange = (evt) => {

        const {name,value} = evt.target
        setBookingInfo((oldValue) => {
            return {
                ...oldValue,
                [name]:value
            }
        })

    }


    return (
        <div>

            {isLoaded && <div className={'relative h-[100vh] w-full flex flex-col justify-center items-center bg-gray-100'}>
                {
                    searchParams.get("bookingType") === "stays" || searchParams.get("bookingType") === "activities" ?
                    <StayForm
                    imageURL={service.imageURL}
                    serviceTitle={service.title}
                    servicePrice={service.price}
                    serviceID={service._id}
                    minDateCheckIn={minDateCheckIn}
                    minDateCheckOut={minDateCheckOut}
                    makeABooking={makeABooking}
                    inputChange={handleChange}
                    totalPrice={totalPrice}
                    />
                    :
                    <TransForm
                    serviceID={service._id}
                    makeABooking={makeABooking}
                    imageURL={service.imageURL}
                    serviceTitle={service.title}
                    servicePrice={service.price}
                    depart={`${service.location.country},${service.location.city},${service.uniqueFeatures.tripFromAddress.streetName},${service.uniqueFeatures.tripFromAddress.postCode}`}
                    arrival={`${service.uniqueFeatures.tripToAddress.country},${service.uniqueFeatures.tripToAddress.city},${service.uniqueFeatures.tripToAddress.streetName},${service.uniqueFeatures.tripToAddress.postCode}`}/>
                    
                }
            </div>}
            
        </div>
    )

}

export default BookingService