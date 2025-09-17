import Navigation from "../components/navigation"
import {Outlet,useNavigate,ScrollRestoration,useLocation} from "react-router-dom"
import {useState} from "react"
import MenuSlider from "../components/menu-slider"
import MobileSearchForm from "../components/mobileSearch"
import { useEffect } from "react"
import {isLoggedClient} from "../mockups/middleware"
import { useMyContext } from "../context/context"

function Layout(){

    /*
    layout for shared screen routes changes body parts and remain still the navigation bar and
    footer
     */

    const [value,jwtToken,setJwtToken,expIn,setExpIn,accountType,setAccountType] = useMyContext()
    const [slideWidth,setSlideWidth] = useState('0')
    const [showSearchForm,setShowSearchForm] = useState(false)
    const [searchText,setSearchText] = useState("")
    const location = useLocation()
    const navigate = useNavigate()

    const handleRedirect = (redirectLink) =>{
        navigate(redirectLink)
    }

    useEffect(()=>{
        isLoggedClient(location.pathname,accountType,expIn,handleRedirect,"/login?redirect=true")
    },[useLocation])

    const handleSlideWidth = (width)=>{
        setSlideWidth(`${width}%`)
    }

    const toggleForm = (state)=>{
        setShowSearchForm(state)
    }

    const handleChange = (evt) => {
        const {value} = evt.target
        setSearchText(value)
    }

    const handleSearch = () => {
        navigate(`services/search?searchTerm=${searchText}`)
    }


    return (
        <div>
            <Navigation handleSlideWidth={handleSlideWidth} state={true} toggleForm={toggleForm}/>
            <Outlet context={[searchText,handleChange,handleSearch]}/>
            <MenuSlider slideWidth={slideWidth} handleSlideWidth={handleSlideWidth}/>
            <MobileSearchForm showSearchForm={showSearchForm} handleSearch={handleSearch} handleChange={handleChange} inputValue={searchText} showForm={showSearchForm} state={false} toggleForm={toggleForm}/>
            <ScrollRestoration getKey={(location,matches) => location.pathname}/>
        </div>
    )

}

export default Layout