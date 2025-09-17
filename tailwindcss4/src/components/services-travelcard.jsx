//build a card component for services like flights and buses
import Image from "./image"
import {NavLink,useNavigate} from "react-router-dom"
import {useMyContext} from "../context/context"
import Button from "./button"
import { toast } from "react-toastify"
import {addFavorite} from "../crud/favorites"


function ServiceTravelCard(props){

    const [value,jwtToken,setJwtToken,expIn,setExpIn,accountType,setAccountType] = useMyContext()
    const navigate = useNavigate()

    const handleAddFavs = async() => {

        try{
            const serviceID = props.id
            const {data} = await addFavorite({serviceID,jwtToken})
            const notify = () => toast.success("service added to favorites",{className:"bg-red-500",hideProgressBar:true,autoClose:2000})
            notify()
        }catch(err){
            if(err.status == "401"){
                navigate("/login?redirect=true")
            }
        }
    
    }

    return (
        <div className={props.cardStyle}>
            <div className={props.imageContainerStyle}>
                <Image imageURL={props.imageURL} imageStyle={props.imageStyle}/>
                <div className={'absolute top-1 left-1 text-white text-shadow-black text-shadow-lg font-bold'}>
                    <p className={'text-[1.2rem]'}>{props.title}</p>
                </div>
                <Button btnType={'button'} btnStyle={'absolute top-0 right-1 cursor-pointer text-[1.7rem]'} btnInnerText={value.icons[13].icon} handleClick={handleAddFavs}/>
                <NavLink className={'absolute bottom-1 left-1 text-[1.7rem]'} to={props.serviceURL} relative={props.isRelative ? 'path':'route'}>{value.icons[14].icon}</NavLink>
                <NavLink className={'absolute bottom-1 right-1 bg-blue-400 px-5 py-2 rounded-tl-xl rounded-br-xl shadow-black shadow-xl/30 hover:text-white'} to={props.bookingURL} relative={props.isRelative ? "path":"route"}>$ {props.price} {value.icons[6].icon}</NavLink>
                
            </div>
            <div className={props.infoStyle}>
                <p>{value.icons[11].icon} : {props.depart}</p>
                <p>{value.icons[12].icon} : {props.arrival}</p>
            </div>
        </div>
    )

}

export default ServiceTravelCard