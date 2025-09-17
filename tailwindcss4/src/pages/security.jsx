//builds page for changing security settings or change log in credentials
import {useMyContext} from "../context/context"
import Input from "../components/input"
import Button from "../components/button"
import Modal2 from "../components/modal2"
import { MdModeEdit } from "react-icons/md";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { updateCredentials,updatePassword,getProfileInformation } from "../crud/users";

function Security(){

    const [value,jwtToken,setJwtToken,expIn,setExpIn,accountType,setAccountType] = useMyContext()
    const [showModal,setShowModal] = useState(false)//modal state for login details modify form
    const [credential,setCredential] = useState({
        name:"",
        value:""
    })

    const [userEmail,setUserEmail] = useState("")
    const navigate = useNavigate()

    useEffect(()=>{

        const fetchProfileInfo = async () => {

            try{
                const {data} = await getProfileInformation(jwtToken)
                setUserEmail(data.profileInformation.email)
            }catch(err){
                console.log(err)
            }

        }

        fetchProfileInfo()

    },[])


    //credentials of a currently logged in user

    const modifyCredential = async (name) => {

        setCredential((oldValue) => {
            
            return name === "email" ? {
                name:name,
                value:userEmail
            }:{
                name:name,
                value:"**********"
            }
        })

        setShowModal(true)
    }

    const closeModify = async () => {
        setShowModal(false)
    }

    const handleChange = (evt) => {
        const {name,value} = evt.target
        setCredential({name,value})
    }

    const handleUpdateCredentials = async() => {

        try{

            const {name,value} = credential
            const {data} = await updateCredentials({name,value,jwtToken})
            setUserEmail(data.profileInformation.userEmail)
            setShowModal(false)
            
        }catch(err){
            if(err.status == "401"){
                navigate(`/login?redirect=true`)
            }
        }

    }

    return (
        <div className={"flex flex-col "}>

            <div className={"text-[10rem] text-center shadow-sm shadow-gray-300 rounded-lg"}>
               <p>{value.icons[16].icon}</p>
            </div>

            <div className={"shadow-sm shadow-gray-300 rounded-lg mt-5 py-10"}>

                <div className={"flex w-[99%] m-auto "}>
                    <span className={"w-[15%] md:w-[10%]  bg-blue-500 rounded-l-lg border-2 border-blue-500 text-white text-[1.5rem] font-bolder text-center pt-1.4 box-border inline"}>
                        {value.icons[16].icon}
                    </span>
                    <Input
                    inputType={"text"}
                    inputValue={userEmail}
                    inputStyle={"w-[69%] border-2 outline-none bg-gray-200 border-solid border-blue-500 py-3 rounded-r-lg px-2 box-border"}
                    isDisabled={true}/>

                    <Button
                    btnInnerText={<MdModeEdit className={"inline text-[1.5rem]"}/>}
                    btnStyle={"w-[15%] ml-auto bg-black text-white rounded-lg"}
                    handleClick={()=>modifyCredential("email")}/>

                </div>
                <br></br>
                <div className={"flex w-[99%] m-auto"}>
                    <span className={"w-[15%] md:w-[10%] bg-blue-500 rounded-l-lg border-2 border-blue-500 text-white text-[1.8rem] text-center pt-1.4 box-border"}>
                        {value.icons[23].icon}
                    </span>
                    <Input
                    inputType={"text"}
                    inputValue={"**************"}
                    inputStyle={"w-[69%] border-2 outline-none bg-gray-100 border-solid border-blue-500 py-3 rounded-r-lg px-2 box-border"}
                    isDisabled={true}/>

                    <Button
                    btnInnerText={<MdModeEdit className={"inline text-[1.5rem]"}/>}
                    btnStyle={"w-[15%] ml-auto bg-black text-white text-center rounded-lg"}
                    handleClick={()=>modifyCredential("password")}
                    />
                    <Modal2 modalStyle={"w-[98%] m-auto pt-14 rounded-lg md:w-[70%] lg:w-[50%] xl:w-[45%]"} handleCloseModal={closeModify} showModal={showModal}>
                        <div>
                            <label className={"mt-1 mb-2"}>{`Enter new ${credential.name}:` }</label>
                            <Input

                            inputType={"text"}
                            inputName={credential.name}
                            inputValue={credential.value}
                            inputChange={handleChange}
                            inputStyle={"border-1 w-[100%] py-2 rounded-lg outline-none px-2 box-border mt-2"}/>

                            <Button
                            btnInnerText={"submit"}
                            btnStyle={"w-[100%] mt-2 py-2 rounded-lg bg-black cursor-pointer text-white hover:bg-gray-900"}
                            handleClick={handleUpdateCredentials}

                            />

                        </div>
                    </Modal2>

                </div>

            </div>
        </div>
    )

}

export default Security