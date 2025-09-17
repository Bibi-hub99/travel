//returns a sign up page for the app
import {Outlet,useMatch,NavLink} from "react-router-dom"

function SignUp(){

    const allLink = 'w-[50%] py-2'
    const activeLink = 'bg-blue-400 '+allLink
    const inActiveLink = 'bg-gray-200 '+allLink

    const checkLink = ({isActive}) => isActive ? activeLink:inActiveLink

    return (
        <div className={'h-[100vh] fixed w-[100%] flex flex-col justify-center border-1 items-center bg-gray-50 overflow-auto'}>

            <div className={'font-medium w-[100%] md:w-[70%] lg:w-[50%]'}>


                <div className={'shadow-gray-400 shadow-md box-border rounded-xl bg-white'}>
                    <div className={'rounded-t-xl flex text-center p-2 rounded-lg'}>
                        <NavLink className={checkLink} to={'.'} end style={{borderRadius:".5rem 0 0 .5rem"}}>Client</NavLink>
                        <NavLink className={checkLink} to={'service-provider'} style={{borderRadius:"0 .5rem .5rem 0"}}>Service Provider</NavLink>

                    </div>
                    <div className={'py-2 px-5'}>
                        <p className={'underline text-center my-2'}>Enter service provider information:</p>
                        <Outlet/>
                    </div>
                </div>

            </div>

        </div>
    )

}

export default SignUp