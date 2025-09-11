//builds component for favorites items
import Image from "../components/image"
import {Link} from "react-router-dom"
import { ImBin2 } from "react-icons/im";
import Button from "../components/button"

function Favorite(props){

    return (
        <div className={"flex mb-5 shadow-sm shadow-gray-500 rounded-lg py-2 px-2"}>

            <div className={"w-[30%] h-[100px]"}>
                <Image
                imageURL={props.imageURL}
                imageStyle={"h-full w-full rounded-xl object-cover"}
                />
            </div>

            <div className={"w-[70%] px-2 box-border relative"}>
                <p>{props.title}</p>
                <p>{props.price}</p><br></br>
                <Link className={"py-2 px-2 bg-blue-400 rounded-lg hover:text-white"} to={props.urlLink}>Book Now</Link>
                <Button
                btnInnerText={<ImBin2 className={"inline"}/>}
                handleClick={()=>props.handleDeleteFavorite(props.id)}
                btnStyle={"absolute b-0 right-0 hover:bg-gray-300 cursor-pointer px-3 py-1 rounded-lg"}/>
            </div>

        </div>
    )

}

export default Favorite