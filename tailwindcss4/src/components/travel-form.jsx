import Input from "./input"
import Button from "./button"

function TravelForm(props){

    const textStyle = 'border-1 w-[100%] py-1 rounded-xl px-2 py-2 box-border outline-none'

    return (
        <form name='travel-form'>

            <div className={'px-2 box-border'}>

                <div className={'flex justify-between box-border'}>

                    <div className={'w-[48%]'}>
                        <Input inputType={'text'}
                        inputName={"depart"}
                        inputValue={props.depart}
                        inputPlaceholder={'From:City'}
                        inputChange={props.handleChange}
                        inputStyle={textStyle}/>
                    </div>

                    <div className={'w-[48%]'}>
                        <Input inputType={'text'}
                        inputName={"arrival"}
                        inputValue={props.arrival}
                        inputPlaceholder={'To:City'}
                        inputChange={props.handleChange}
                        inputStyle={textStyle}/>
                    </div>

                </div>

                <br></br>

                <div className={'flex justify-between'}>     

                    <Input 
                    inputType={'date'}
                    inputName={'date'}
                    inputValue={props.date}
                    inputStyle={'border-1 py-1 rounded-xl w-[69%] md:w-[70%]'}
                    inputChange={props.handleChange}
                    />

                    <Button
                    btnType={'submit'}
                    btnInnerText={'search'}
                    handleClick={props.handleSearchTicket}
                    btnStyle={'w-[15%] md:w-[14%] rounded-xl bg-black text-white cursor-pointer hover:bg-gray-800'}/>

                    <Button
                    btnType={'button'}
                    btnInnerText={'clear'}
                    btnStyle={'bg-red-400 w-[15%] md:w-[14%] rounded-xl py-2 px-2 cursor-pointer hover:bg-gray-300 text-white hover:text-black'}
                    handleClick={props.handleClearSearch}/>

                </div>

            </div>

        </form>
    )

}

export default TravelForm