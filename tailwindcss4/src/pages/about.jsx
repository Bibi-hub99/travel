//builds an about a company page to include company information
import {NavLink} from "react-router-dom"
import { FaChevronDown } from "react-icons/fa6";
import { useMyContext } from "../context/context";
import Trends from "../components/trends"
import Image from "../components/image"
import {ourServices,ourMission} from "../mockups/middleware"

function AboutPage(){

    const [value] = useMyContext()
    const bg_image = 'bg-[url(https://images.unsplash.com/photo-1455587734955-081b22074882?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWx8ZW58MHx8MHx8fDA%3D)]'

    return (
        <div className={"mb-20"}>

            <div className={`h-[100vh] relative w-[100%] flex flex-col  justify-center items-center ${bg_image} bg-no-repeat bg-cover`}>

                <div className={"h-full w-full grid grid-cols-1 md:grid-cols-2"}>

                    <div className={`h-full w-[100%] bg-[url(https://plus.unsplash.com/premium_photo-1661963208071-9a65b048ebaf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8YnVzfGVufDB8fDB8fHww)] bg-no-repeat bg-cover bg-center`}>
                        
                    </div>
                </div>

                <div className={"absolute text-[2rem] font-medium text-center w-[98%] m-auto"}>
                    <h2 className={"left-anima"}>Ready to book with us for smooth and safe travel ?</h2>
                    <div className={"middle-anima"}>
                        <NavLink className={"hover:no-underline text-white hover:text-blue-500"} to={""}>
                            Book Now {value.icons[6].icon}
                        </NavLink>
                    </div>

                    <div className={"right-anima text-white"}>

                        <a className={"inline-block hover:text-blue-500"} href={`#introduction`}>
                            <p className={"m-0 text-[1.5rem]"}>See More</p>
                            <p className={"-mt-5 text-[1.5rem]"}><FaChevronDown className={"inline"}/></p>
                        </a>

                    </div>

                </div>


            </div>

            <div className={`${value.containerStyle}`}>

                <Trends trendContainerStyle={"intro-style"}  heading={"who are we ?"}>

                    <div id={"introduction"}>
                        <abbr title={"travel.com"}>Travel.com</abbr> is a an online marketplace between sellers and buyers of products or services.
                        we offer opportunities for everybody our prices are very affordable and are the cheapest to buy but the strongest for durability.
                        <b>Travel.com</b> founded in 2000 with more than 15 years od experience has been ensuring smooth and safe travels and stays for tourists 
                        by providing them with services monitored and checked suitability for use by general public. we connect tourists, individuals and anybody in need of a service 
                        with the best providers of those services at no expensive fee. we have for years been connecting clients and sellers all over the world very safely and guaranteed deliveries.
                        
                    </div>

                </Trends>

                <div className={"flex-cont"}>

                    <div className={"image-cont"}>
                        <Image
                        imageStyle={'h-full w-full rounded-xl'} 
                        imageURL={'https://plus.unsplash.com/premium_photo-1681487924146-c091598b7e8a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D'}/>
                    </div>

                    <div className={"des-cont"}>

                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi repudiandae, assumenda tempora quis quas accusantium, quaerat sed quae error reprehenderit fugiat! Doloribus excepturi similique veniam voluptas commodi! Veritatis, temporibus incidunt.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi repudiandae, assumenda tempora quis quas accusantium, quaerat sed quae error reprehenderit fugiat! Doloribus excepturi similique veniam voluptas commodi! Veritatis, temporibus incidunt.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi repudiandae, assumenda tempora quis quas accusantium, quaerat sed quae error reprehenderit fugiat! Doloribus excepturi similique veniam voluptas commodi! Veritatis, temporibus incidunt.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi repudiandae, assumenda tempora quis quas accusantium, quaerat sed quae error reprehenderit fugiat! Doloribus excepturi similique veniam voluptas commodi! Veritatis, temporibus incidunt.</p>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Modi repudiandae, assumenda tempora quis quas accusantium, quaerat sed quae error reprehenderit fugiat! Doloribus excepturi similique veniam voluptas commodi! Veritatis, temporibus incidunt.</p>
                    </div>

                </div>

                <Trends trendContainerStyle={"intro-style"} heading={"What are our services ?"}>
                    <div>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>
                        <p>we offer various services specifically focusing on travel, tourism, staying, transport and activities</p>

                    </div>
                </Trends>

                <div className={`service-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 pt-10`}>

                    {
                        ourServices.map((each)=>{

                            return (

                                <div className={"service-listings"} key={`service-lists${each.id}`}>
                                    <Image
                                    imageURL={each.imageURL}
                                    imageStyle={'h-full w-full rounded-xl'}/>
                                </div>
                                
                            )
                        })
                    }

                </div>

                <Trends trendContainerStyle={"intro-style"} heading={"Our Mission"}>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis, rerum illo. Corporis nam debitis cupiditate eum libero quae doloremque earum, illo eius possimus praesentium voluptates ducimus dignissimos quidem cum quibusdam.</p>

                </Trends>

                <div className={"service-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 lg:justify-center gap-2 pt-10"}>

                    {
                        ourMission.map((each) => {

                            return (

                                <div className={"service-listings lg:col-span-2"} key={`misson${each.id}`}>
                                    <Image
                                    imageURL={each.imageURL}
                                    imageStyle={'h-full w-full rounded-xl'}/>
                                </div>
                                
                            )
                        })
                    }
                    <div className={"flex flex-col flex-row lg:col-span-6 lg:justify-center"}>

                        <div className={"service-listings lg:w-[33.33%] mr-2"}>
                            <Image
                            imageURL={"https://images.unsplash.com/photo-1533073526757-2c8ca1df9f1c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2hvaWNlfGVufDB8fDB8fHww"}
                            imageStyle={'h-full w-full rounded-xl'}/>
                        </div>
                        <div className={"service-listings lg:w-[33.33%] ml-2 "}>
                            <Image
                            imageURL={"https://plus.unsplash.com/premium_photo-1682309504951-43bae484e04d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cmF0aW5nc3xlbnwwfHwwfHx8MA%3D%3D"}
                            imageStyle={'h-full w-full rounded-xl'}/>
                        </div>

                    </div>

                </div>

                <div className={"mt-[2rem]"}>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate maiores suscipit ab, sequi dolorem doloribus quas neque molestiae incidunt esse eos. Nam rem aspernatur quam repudiandae, eum blanditiis molestiae rerum!</p>

                </div>

            </div>


        </div>
    )

}

export default AboutPage