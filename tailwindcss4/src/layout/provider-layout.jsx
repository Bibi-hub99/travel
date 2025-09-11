import ProviderNav from "../provider-components/navigation"
import Dashboard from "../provider-components/dashboard"
import PageInformation from '../provider-components/page-information'
import {useMyContext} from "../context/context"
import {Outlet,useNavigate,useLocation} from "react-router-dom"
import SliderMenu from "../provider-components/slider-menu"
import { isLoggedServicer } from "../mockups/middleware"
import {useState,useEffect} from "react"

function ProviderLayout(){

    const [value,jwtToken,setJwtToken,expIn,setExpIn,accountType,setAccountType] = useMyContext()
    const [width,setWidth] = useState('0%')
    const location = useLocation()

    const toggleSlideWidth = (width) => {
        setWidth(`${width}%`)
    }

    const navigate = useNavigate()
    const handleRedirect = (redirectLink) => {
        navigate(redirectLink)
    }

    useEffect(()=>{
        console.log("gggggggggggg")
        isLoggedServicer(location.pathname,accountType,expIn,handleRedirect,"/login?redirect=true")
    },[location.pathname])

    return (
        <div className={''}>
            <ProviderNav toggleSlideWidth={toggleSlideWidth}/>
            <div className={'flex'}>
                <Dashboard/>
                <div className={`w-[90%] md:ml-[10%] lg:w-[92%] lg:ml-[8%] ${value.containerStyle} md:w-[100%] box-border`}>
                    <PageInformation/>
                    <div className={'px-2 box-border pt-10'}>
                        <Outlet/>
                    </div>
                </div>
            </div>
            <SliderMenu slideWidth={width} toggleSlideWidth={toggleSlideWidth}/>
        </div>
    )

}

export default ProviderLayout