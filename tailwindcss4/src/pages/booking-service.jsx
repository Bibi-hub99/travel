import {bookService,makeBooking} from "../crud/booking"
import {isLoggedIn} from "../utils/auth"
import {useEffect,useState} from "react"
import {useParams,useNavigate,Navigate,useSearchParams} from "react-router-dom"
import StayForm from "../components/stayForm"
import TransForm from "../components/transportForm"
import {useMyContext} from "../context/context"
import {loadStripe} from "@stripe/stripe-js"

function BookingService(){

    const [value,jwtToken,setJwtToken,expIn,setExpIn] = useMyContext()

    const {serviceID} = useParams()
    const [searchParams,setSearchParams] = useSearchParams()
    const [service,setService] = useState({})
    const [bookingInfo,setBookingInfo] = useState({})//handles booking info like check in and checkout date for apartment
    const [flashBang,setFlashBang] = useState(false)


    const navigate = useNavigate()

    useEffect(()=>{


        const findService = async(serviceID,token)=>{
            try{
            const {data} = await bookService(serviceID,token)
            setService(data.service)
            setFlashBang(true)
            }catch(err){
                if(err.status === 401){
                    navigate('../login',{relative:'route'})
                }else if(err.status === 403){
                    console.log('user not permitted for resource')
                }
               console.log(err.message + ' error')
            }
        }

        findService(serviceID,jwtToken)

    },[serviceID])

    /*if(!isLoggedIn(expIn)){
        return (
            <Navigate to={'../login'}/>
        )
    }*/

    const makeABooking = async () => {
        try{

            const {data} = await makeBooking({serviceID,jwtToken,...bookingInfo})
            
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

            {flashBang && <div className={'relative h-[100vh] w-full flex flex-col justify-center items-center bg-gray-100'}>
                {
                    searchParams.get("bookingType") === "stays" || searchParams.get("bookingType") === "activities" ?
                    <StayForm
                    imageURL={service.imageURL}
                    serviceTitle={service.title}
                    servicePrice={service.price}
                    serviceID={service._id}
                    makeABooking={makeABooking}
                    inputChange={handleChange}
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