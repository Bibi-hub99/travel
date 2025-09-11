//builds modal 2
import { createPortal } from "react-dom"
import Button from "../components/button"

function Modal2(props){

    return (
        createPortal(

            <>
            
                {props.showModal && <div className={"w-full h-[100vh] flex flex-col fixed top-0"} style={{backgroundColor:"rgba(0,0,0,0.8)",zIndex:"20"}}>
                
                    <div className={`bg-white ${props.modalStyle} relative py-2`}>

                        <div className={"absolute top-0 w-[100%] py-1 px-1"}>
                            <Button
                            btnInnerText={"close"} 
                            btnStyle={"hover:bg-gray-300 cursor-pointer block ml-auto right-1 rounded-md py-2 px-2"}
                            handleClick={props.handleCloseModal}/>

                            <hr className={"mt-2 border-gray-300 border-none bg-gray-300 h-[.1rem]"}></hr>
                        </div>

                        <div className={"w-[99%] mx-auto rounded-lg overflow-auto py-2 px-2 box-border"}>

                            {
                                props.children
                            }
                        </div>


                    </div>

                </div>}

            </>,
            document.getElementById('modal')
        )
    )

}

export default Modal2