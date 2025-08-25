const FavoriteModel = require("../models/favorites")
const ServiceModel = require("../models/services")

const getFavorites = async (req,res,next) => {

    try{

        const userID = String(req.user._id)

        const favorites = await FavoriteModel.find({
            userID:userID
        })

        console.log(favorites)

    }catch(err){
        console.log(err)
    }

}

const addFavorite = async (req,res,next) => {

    try{

        const {serviceID} = req.params
        const userID = String(req.user._id)

        if(serviceID !== "undefined" && serviceID !== undefined){

            await FavoriteModel.updateOne({userID},{$addToSet:{favorites:serviceID}},{upsert:true})
            const favorites = await FavoriteModel.findOne({userID:userID},{favorites:1,userID:1})
            const myFavorites = await ServiceModel.find({
                _id:{
                    $in:favorites.favorites
                }     
            })
            console.log(myFavorites)
            console.log('added to favorites')
            res.status(200).json({success:true,message:'favorite added successfully'})

        }

    }catch(err){
        console.log(err)
    }

}

module.exports = {addFavorite,getFavorites}