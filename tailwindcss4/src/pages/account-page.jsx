//builds a page for client account logged in page
import {useMyContext} from "../context/context"
import {NavLink} from "react-router-dom"
import Input from "../components/input"
import {useState} from "react"

function AccountPage(){

    const [value] = useMyContext()
    const [slideStyle,setSlideStyle] = useState("none")
    //const []


    const allLink = 'w-full border-2 text-center py-2 px-5 rounded-lg mb-2 mr-3'
    const activeLink = ' '+allLink
    const inActiveLink = ' '+allLink

    const isActive = ({isActive}) => isActive ? activeLink : inActiveLink

    return (
        <div className={"mt-20"} style={{zIndex:"9"}}>

            <div className={"w-[98%] m-auto"}>


                <div className={"w"}>
                    <NavLink className={isActive}>{value.icons[13].icon}</NavLink>
                    <NavLink className={isActive}>{value.icons[21].icon}</NavLink>
                    <NavLink className={isActive}>{value.icons[22].icon}</NavLink>

                </div>

                <div>
                    <Input
                    inputType={"text"}
                    inputStyle={"border-1 border-solid mt-5 w-[100%] py-2 rounded-md"}
                    />
                </div>

            </div>


        </div>
    )

}

export default AccountPage