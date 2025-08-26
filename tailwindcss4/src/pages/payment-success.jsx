//returns a page for a successful payment and booking or failure but renders logically
import { TiTick } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";
import {useSearchParams,useNavigate} from "react-router-dom"
import Button from "../components/button"


function PaymentSuccess(){

    const [searchParams,setSearchParams] = useSearchParams()
    const navigate = useNavigate()

    const handleNavigate = () => {
        navigate("../booking")
    }

    const paymentStatus = searchParams.get("payment-status") !==null && searchParams.get("payment-status") !== "null" ? searchParams.get("payment-status") : false

    return (
        <div className={"h-[100vh] w-[100%] bg-gray-100 flex flex-col items-center justify-center"}>

            <div className={'bg-white h-[50%] w-[90%] md:w-[70%] lg:w-[50%] rounded-xl text-center flex flex-col justify-center'}>
                <div className={''}>
                    <h2>{paymentStatus === true || paymentStatus === 'true' ? "Your Booking was successful, thanks for booking with us !!!" : "Your Booking was cancelled due to various reasons try again"}</h2>
                    <br></br>
                    <br></br>
                    <h2>{paymentStatus === true || paymentStatus === 'true' ? <TiTick className={"text-green-700 inline text-5xl"}/> :<IoMdClose className={"text-red-700 inline text-5xl"}/>}</h2>
                    {paymentStatus === true || paymentStatus === "true" && <Button 
                    btnInnerText={'Book Again'} 
                    btnStyle={'mt-5 bg-green-500 px-2 py-2 rounded-xl cursor-pointer'} 
                    btnType={'button'}
                    handleClick={handleNavigate}
                    />}

                </div>
            </div>

        </div>
    )

}

export default PaymentSuccess