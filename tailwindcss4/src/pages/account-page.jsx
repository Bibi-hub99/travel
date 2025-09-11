//builds a page for client account logged in page
import {useMyContext} from "../context/context"
import {NavLink,useMatch,Outlet,useLocation,useSearchParams} from "react-router-dom"
import Input from "../components/input"
import {useState,useEffect} from "react"
import Button from "../components/button"

function AccountPage(){

    const [value] = useMyContext()
    const [slideStyle,setSlideStyle] = useState("none")
    const [searchTerm,setSearchTerm] = useState("")
    const [searchParams,setSearchParams] = useSearchParams()
    const [slidePlaceholder,setSlidePlaceholder] = useState("")
    const [slides,setSlides] = useState(["search something....","enter words...","search activity"])
    const location = useLocation()
    const marginTop = (location.pathname === "/client-account" || location.pathname === "/client-account/history") === true ? "mt-[12rem]":"mt-[8rem]"
    const allLink = 'w-full border-1 text-center py-2 px-5 rounded-lg mb-2 mr-3'
    const activeLink = ' '+allLink
    const inActiveLink = ' '+allLink


    useEffect(()=>{
        
        let slideIndex = 0

        const timeInterval = setInterval(()=>{

            slideIndex++
            if(slideIndex > slides.length){
                slideIndex = 1
            }
            setSlidePlaceholder(slides[slideIndex-1])

        },2000)

    },[])

    useEffect(()=>{

        const handleSearch = () => {

            setSearchParams((oldValue) =>{
                return {
                    ...oldValue,
                    searchTerm:searchTerm
                }
            })

        }

        handleSearch()

    },[searchTerm])


    //for handling onChange event
    const handleChange = (evt) => {
        const {value} = evt.target
        setSearchTerm(value)
    }



    const isActive = ({isActive}) => isActive ? activeLink : inActiveLink

    return (
        <div>

            <div className={"mt-[3rem] w-[100%] fixed top-0 pb-4 pt-5  shadow-gray-200 shadow-sm bg-white rounded-b-md"} style={{zIndex:"8"}}>

                <div className={"w-[98%] mx-auto"}>


                    <div className={""}>
                        <NavLink className={isActive} to={"."}>{value.icons[13].icon}</NavLink>
                        <NavLink className={isActive} to={"security"}>{value.icons[21].icon}</NavLink>
                        <NavLink className={isActive} to={"history"}>{value.icons[22].icon}</NavLink>

                    </div>

                    {(location.pathname === "/client-account" || location.pathname === "/client-account/history") && <div className={"relative"}>
                        <Input
                        inputType={"text"}
                        inputName={"searchTerm"}
                        inputChange={handleChange}
                        inputPlaceholder={slidePlaceholder}
                        inputValue={searchTerm}
                        inputStyle={"border-1 border-gray-200 outline-none border-solid mt-5 w-[100%] py-2 rounded-md px-2 box-border"}
                        />

                        <Button
                        btnInnerText={value.icons[0].icon}
                        btnStyle={"absolute top-[40%] right-1 px-5 py-1 rounded-lg bg-black text-white cursor-pointer hover:bg-gray-900"}/>

                    </div>}

                </div>


            </div>

            <div className={`${marginTop} w-[98%] mx-auto`}>
                <Outlet/>
            </div>

        </div>
    )

}

export default AccountPage