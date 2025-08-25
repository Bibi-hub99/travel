//handles backend logic for making bookings for a service
const bookingModel = require("../models/bookings")
const serviceModel = require("../models/services")
const {sendMail} = require("../utils/email")

const makeBooking = async (req,res,next) => {

    try{

        const {serviceID} = req.params

        const serviceToBook = await serviceModel.findById(serviceID,{_id:1,price:1,title:1,imageURL:1,category:1,uniqueFeatures:1})

 
       return  res.status(200).json({success:true})

        /*const bookingObj = {
            //userID:req.user_id,
        }

        const userID = String(req.user._id)

        if(serviceToBook.category === "stays" || serviceToBook.category === "activities"){

            const {check_in_date,check_out_date} = req.body

            if(new Date(check_in_date) > new Date(check_out_date)){
                console.log("wrong booking")
                return res.status(201).json({success:false,message:'check in should be before check out date'})
            }


            bookingObj.$push = {
                bookings_information:{
                    userID:userID,
                    uniqueFeatures:{
                        checkIn:check_in_date,
                        checkOut:check_out_date
                    }
                }
            }

            //checking if there is a document within the same range as the requested booking range

            if(serviceToBook.category === "stays"){
                
                const checkAvailability = await bookingModel.findOne({$and:[{serviceID:serviceID},{"bookings_information.uniqueFeatures.checkOut":{$gte:check_in_date}}]})

                if(!checkAvailability){

                    await bookingModel.updateOne({serviceID:serviceID},bookingObj,{upsert:true})
                    console.log('booking successful')

                }else{
                    console.log('not available')
                }

            }else if(serviceToBook.category === "activities"){

                await bookingModel.updateOne({serviceID},bookingObj,{upsert:true})
                console.log("booking successful")

            }

        }

        if(serviceToBook.category === "buses" || serviceToBook.category === "flights"){
            
            bookingObj.$push = {

                bookings_information:{
                    userID:userID
                }

            }

            if(serviceToBook.uniqueFeatures.numberOfTickets > 0){
                await serviceModel.findByIdAndUpdate(serviceID,{$inc:{'uniqueFeatures.numberOfTickets':-1}})
                await bookingModel.updateOne({serviceID:serviceID},bookingObj,{upsert:true}) 
                console.log('booking successfully')
            }else{
                console.log('tickets no longer available')
            }

        }*/
        res.status(200).json({success:true})

    }catch(err){
        console.log(err.message)
    }

}

module.exports = {makeBooking}