//page for forgotten password
import Input from "../components/input"
import Button from "../components/button"
import {useState} from "react"
import {forgotPassword} from "../crud/users"

function ForgotPassword(){

    const [emailInput,setEmailInput] = useState("")
    const [responseMsg,setResponseMsg] = useState({
        state:false,
        message:""
    })

    const handleForgotPassword = async() => {

        try{
            const {data} = await forgotPassword(emailInput)
            console.log(data)
        }catch(err){
            console.log(err)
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