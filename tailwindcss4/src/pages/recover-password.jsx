import Input from "../components/input"
import Button from "../components/button"
import {useState,useEffect} from "react"
import {useSearchParams,useNavigate} from "react-router-dom"
import {verifyOtp,updatePassword} from "../crud/users"
import {toast} from "react-toastify"


function RecoverPassword(){

    const inputStyle = 'border-1 border-gray-300 w-[100%] py-2 rounded-md mb-5 px-2 outline-none'

    const [otp,setOtp] = useState(["","","","",""])
    const [newPassword,setNewPassword] = useState({
        password:"",
        confirm_password:"",
        userID:""
    })
    const [inputType,setInputType] = useState("password")
    const [isValid,setIsValid] = useState(false)
    const [searchParams,setSearchParams] = useSearchParams()
    const [loadingStyle,setLoadingStyle] = useState("hidden")
    const navigate = useNavigate()

    const handleChange = (evt) => {

        const {name,value} = evt.target

        setNewPassword((oldValue) => {
            return {
                ...oldValue,
                [name]:value
            }
        })

    }

    //getting session id from the url we redirected to
    const session_id = searchParams.get("session_id")
    useEffect(()=>{

    },[])

    const handleTogglePass = (evt) => {
        const {checked} = evt.target
        setInputType(checked ? "text":"password")
    }

    const handleOtpChange = (evt) => {

        const {name,value} = evt.target

        setOtp((oldValue) => {

            return oldValue.map((each,index) => {
                return name == index ? value:each
            })
        })
    }

    const handleVerifyOtp = async () => {

        try{
            setLoadingStyle("block")
            const {data} = await verifyOtp(session_id,otp)
            setLoadingStyle("hidden")
            setIsValid(data.success)
            setNewPassword((oldValue) => {
                return {
                    ...oldValue,
                    "userID":data.userID
                }
            })
        }catch(err){
            setLoadingStyle("hidden")
            console.log("sssssssssssss")
            toast.error("OTP invalid",{position:"top-center",hideProgressBar:true,progress:false})
            console.log(err)
        }

    }

    const handleUpdatePassword = async () => {

        try{
            const {password,confirm_password,userID} = newPassword
            const {data} = await updatePassword({password,confirm_password,userID})
            toast.success("password updated successfully",{position:"top-center",progress:false,hideProgressBar:true})
            setTimeout(()=>{
                navigate("/login")
            },2000)
        }catch(err){
            toast.error("could not update password")
        }

    }

    return (
        <div className={"w-[98%] m-auto text-center"}>

            <div className={'flex flex-col justify-center h-[100vh] items-center'}>

                {!isValid && <div className={"relative mb-10 shadow-sm shadow-gray-400 w-[95%] py-5 md:w-[80%] lg:w-[70%] xl:w-[50%] rounded-md"}>
                    <h2>Enter Your OTP</h2>
                    <br></br>
                    {
                        otp.map((each,index) => {
                            return (
                                <input
                                type={"text"}
                                key={`otp_${index}`}
                                name={`${index}`}
                                value={each}
                                focus={index == 0 ? "true":"false"}
                                onChange={handleOtpChange}
                                maxLength={1}
                                className={"border-1 w-[3rem] ml-5 py-4 px-2 rounded-md border-gray-200 outline-none text-center "}></input>
                      
                            )
                        })
                    }
                    <br></br>
                    <br></br>
                    <Button
                    btnInnerText={"Verify"}
                    btnType={"button"}
                    btnStyle={"w-[5rem] bg-blue-500 py-2 rounded-md"}
                    handleClick={handleVerifyOtp}/>
                    <div className={`bg-gray-100 absolute inset-0 flex flex-col justify-center ${loadingStyle}`}>
                        
                        <div className={""}>

                            <h2>Verifying...</h2>
                            <span className={'spinner'}>

                            </span>

                        </div>

                    </div>
                </div>}

                {isValid && <div className={"shadow-sm shadow-gray-400 w-[95%] px-5 py-10 md:w-[80%] lg:w-[70%] xl:w-[50%] rounded-md"}>

                    <Input
                    inputType={inputType}
                    inputName={"password"}
                    inputPlaceholder={"Password"}
                    inputChange={handleChange}
                    inputStyle={inputStyle}/>

                    <Input
                    inputType={inputType}
                    inputName={"confirm_password"}
                    inputPlaceholder={"Confirm Password"}
                    inputChange={handleChange}
                    inputStyle={inputStyle}/>

                    <div className={'text-left'}>
                        <Input
                        inputType={'checkbox'}
                        inputName={'show_pass'}
                        inputChange={handleTogglePass}/>
                        <label> Show Password</label>
                    </div>
                    <br></br>
                    <Button
                    btnInnerText={"Send"}
                    btnType={"button"}
                    handleClick={handleUpdatePassword}
                    btnStyle={"bg-black text-white text-white px-5 py-1 rounded-md cursor-pointer hover:bg-gray-800"}/>

                </div>
                }

            </div>

        </div>
    )

}

export default RecoverPassword