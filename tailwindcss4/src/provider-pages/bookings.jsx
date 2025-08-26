//returns a page for service providers to track and view bookings of the services they provide
import {useMyContext} from "../context/context"
import {useState,useEffect} from "react"
import {findServiceBookings} from "../crud/booking"
import Image from "../components/image"

function Bookings(){

    const [value,jwtToken,setJwtToken,expIn,setExpIn,accountType,setAccountType] = useMyContext()
    const [myBookings,setMyBookings] = useState([])
    const currentDate = new Date()

    useEffect(() => {

        const getServiceBookings = async () => {

            try{
                const {data} = await findServiceBookings({jwtToken})
                setMyBookings(data.services)
            }catch(err){
                console.log(err)
            }
            
        }

        getServiceBookings()

    },[])

    //component for a gallery of a service
    const BookingsGallery = (props) =>{

        return (
            <div className={'mb-5 shadow-sm shadow-gray-500 py-2 px-2 box-border'}>

                <div className={'flex'}>

                    <div className={'w-[40%] rounded-lg'}>
                        <Image
                        imageURL={props.imageURL}
                        imageStyle={'w-full h-[100px] rounded-lg object-cover'}/>
                    </div>
                    <div className={'w-[60%] px-2 box-border'}>
                        <h2>{props.title}</h2>
                        <h2>{props.price}</h2>
                        {props.isTrans &&

                            <div>

                                <h2>Tickets Booked : {props.ticketsBooked}</h2>
                                <h2>Tickets Remaining : {props.ticketsRemaining}</h2>

                            </div>
                        }
                    </div>

                </div>

                <div className={'overflow-auto mt-2'}>
                    {props.children}
                </div>

            </div>
        )

    }


    const bookingsMap = myBookings.length > 0 ? myBookings.map((each) => {

        const {_id,title,price,category,description,imageURL,joins1} = each

        //first checking category then selecting the type of table to build for a service bookings
        return category === "stays" || category === "activities" ?
        
        (
            <BookingsGallery key={`bookings${_id}`} title={title} price={price} imageURL={imageURL}>
           
                {joins1.bookings.map((each_bookings)=> <table className={'w-full border-2 text-center border-gray-300 border-solid mb-5'} key={`each_bookings${each_bookings._id}`}>

                    <thead>

                        <tr>
                            <th className={'bg-gray-300 py-1'}>check in</th>
                            <th className={'bg-gray-300 py-1'}>check out</th>
                            <th className={'bg-gray-300 py-1'}>status</th>
                        </tr>

                    </thead>

                    <tbody>
                        <tr>
                            <td className={'py-1'}>{each_bookings.uniqueFeatures.checkIn}</td>
                            <td className={'py-1'}>{each_bookings.uniqueFeatures.checkOut}</td>
                            <td className={'py-1'}>{new Date(each_bookings.uniqueFeatures.checkOut) > currentDate ? "yes":"no"}</td>
                        </tr>
                    </tbody>

                </table>)}

            </BookingsGallery>
        )
        :
        (
            <BookingsGallery key={`bookings${_id}`} title={title} price={price} imageURL={imageURL} isTrans={true} ticketsBooked={each.joins1.total || 0} ticketsRemaining={each.uniqueFeatures.numberOfTickets}>

                {
                    joins1.bookings.length > 0 ? joins1.bookings.map((each_bookings,index) => <table key={`each_bookings${index}`} className={'w-full border-2 text-center border-gray-300 border-solid mb-5'}>

                        <thead>

                            <tr>
                                <th className={'bg-gray-300 py-1'}>Depart</th>
                                <th className={'bg-gray-300 py-1'}>Arrival</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>{each.location.country},{each.location.city},{each.uniqueFeatures.tripFromAddress.streetName},{each.uniqueFeatures.tripFromAddress.postCode}</td>
                                <td>{each.uniqueFeatures.tripToAddress.country}, {each.uniqueFeatures.tripToAddress.city}, {each.uniqueFeatures.tripToAddress.streetName}, {each.uniqueFeatures.tripToAddress.postCode}</td>
                            </tr>

                        </tbody>

                    </table>):<p>No Bookings</p>
                }

            </BookingsGallery>
        )

    }):<p>No Bookings</p>

    return (
        <div>

            <div className={"bg-blue-400 px-2 py-2 rounded-lg"}>
                <h2>See Bookings</h2>
            </div>

            <div className={'mt-5'}>
                {bookingsMap}
            </div>

        </div>
    )

}

export default Bookings