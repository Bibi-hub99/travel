//builds a favorite page for favorites
import { getFavorites,deleteFavorite } from "../crud/favorites"
import {useState,useEffect} from "react"
import {useSearchParams} from "react-router-dom"
import { useMyContext } from "../context/context"
import {toast} from "react-toastify"
import Favorite from  "../components/favorite"

function Favorites(){

    //stores my favorites to be fetched from the DB

    const [myFavs,setMyFavs] = useState([])
    const [searchParams,setSearchParams] = useSearchParams()
    const [value,jwtToken,setJwtToken,expIn,setExpIn,accountType,setAccountType] = useMyContext()

    useEffect(() => {


        const fetchFavorite = async()=> {

            try{

                const {data} = await getFavorites({jwtToken})
                setMyFavs(data.myFavorites)

            }catch(err){
                console.log(err)
            }

        }

        fetchFavorite()


    },[])


    useEffect(()=>{
    

        const searchFilter = async () => {

            const searchTerm = searchParams.get("searchTerm")
            let filteredFavs = []
            const {data} = await getFavorites({jwtToken})

            filteredFavs = [...data.myFavorites].filter((each)=>{
                return each.title.toUpperCase().indexOf(searchTerm.toUpperCase()) > -1
            })

            setMyFavs(filteredFavs)

        }

        searchFilter()

    },[searchParams])


    const handleDeleteFavorite = async(serviceID) => {

        try{
            const {data} = await deleteFavorite({serviceID,jwtToken})
            setMyFavs(data.myFavorites)
            toast.info("Removed from cart")
        }catch(err){
            console.log(err)
        }
        
    }

    return (
        <div>
            
            <div>
                {myFavs.length > 0 ? myFavs.map((each)=>{
                    return (
                        <Favorite
                        key={`favs${each._id}`}
                        id={each._id}
                        urlLink={`../booking/service/booking-type/${each._id}`}
                        handleDeleteFavorite={handleDeleteFavorite}
                        imageURL={each.imageURL} title={each.title}
                        price={each.price}/>
                    )
                }):<p>No Favorite yet</p>}
            </div>

        </div>
    )

}

export default Favorites