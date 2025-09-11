//page for forgotten password
import Input from "../components/input"
import Button from "../components/button"
import {useState} from "react"
import {useNavigate} from "react-router-dom"
import {forgotPassword} from "../crud/users"
import {toast} from "react-toastify"
function ForgotPassword(){

    const [emailInput,setEmailInput] = useState("")
    const [responseMsg,setResponseMsg] = useState({
        state:false,
        message:""
    })

    //for redirecting user to the new create new password page
    //we use the id for the temporary document in the database to locate the session
    const navigate = useNavigate()

    const handleForgotPassword = async() => {

        try{
            const {data} = await forgotPassword(emailInput)

            setTimeout(()=>{
                navigate(`../recover-password?session_id=${data.otp_id}`)
            },2000)

        }catch(err){
            if(err.status == "401"){
                toast.error("no user with that email")
            }
        }

    }

    const handleChange = (evt) => {
        const {value} = evt.target
        setEmailInput(value)
    }

    return (
        <div className={'w-[98%] mx-auto mt-10'}>

            <div className={''}>
            
                <label>Enter Your Email : </label>
                <br></br>
                <br></br>
                <form name={"forgot-password"}>

                    <div className={"flex"}>

                        <Input
                        inputType={'text'}
                        inputName={'email'}
                        inputPlaceholder={"Email"}
                        inputValue={emailInput}
                        inputChange={handleChange}
                        inputStyle={'border-1 border-gray-300 w-[70%] py-2 rounded-md outline-none px-2 box-border'}/>

                        <Button
                        btnType={"button"}
                        btnStyle={"bg-black ml-2 py-2 rounded-md text-white px-2 w-[30%]"}
                        btnInnerText={"Send OTP"}
                        handleClick={handleForgotPassword}/>

                    </div>

                </form>

            </div>
            <br></br>
            <p>Email valid</p>

        </div>
    )

}

export default ForgotPassword