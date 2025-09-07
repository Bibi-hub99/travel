import Input from "../components/input"
import Button from "../components/button"
import {useState,useEffect} from "react"

function RecoverPassword(){

    const inputStyle = 'border-1 border-gray-300 w-[100%] py-2 rounded-md mb-5 px-2 outline-none'

    const [otp,setOtp] = useState(["","","","",""])
    const [isValid,setIsValid] = useState(false)
    const [loadingStyle,setLoadingStyle] = useState("hidden")

    const handleChange = (evt) => {
        const {name,value} = evt.target
        console.log(name,value)
    }

    useEffect(()=>{

        setTimeout(()=>{
            setLoadingStyle("block")
        },3000)

        setTimeout(()=>{
            setLoadingStyle("hidden")
        },6000)

        setTimeout(()=>{
            setIsValid(true)
        },7000)


    },[])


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
                                focus={index == 0 ? "true":"false"}
                                onChange={handleChange}
                                maxLength={1}
                                className={"border-1 w-[3rem] ml-5 py-4 px-2 rounded-md border-gray-200 outline-none text-center "}></input>
                            )
                        })
                    }
                    <br></br>
                    <br></br>
                    <Button
                    btnInnerText={"Verify"}
                    btnStyle={"w-[5rem] bg-blue-500 py-2 rounded-md"}/>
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
                    inputType={"text"}
                    inputName={"password"}
                    inputPlaceholder={"Password"}
                    inputStyle={inputStyle}/>

                    <Input
                    inputType={"text"}
                    inputName={"confirm_password"}
                    inputPlaceholder={"Confirm Password"}
                    inputStyle={inputStyle}/>

                    <Button
                    btnInnerText={"Send"}
                    btnType={"button"}
                    btnStyle={"bg-black text-white text-white px-5 py-2 rounded-md cursor-pointer hover:bg-gray-800"}/>

                </div>
                }

            </div>

        </div>
    )

}

export default RecoverPassword