const mongoose = require("mongoose")

const serviceSchema = new mongoose.Schema({

        vehicleModel: {type:String,required:true},
        status: {type:String, enum:["booked", "completed"], default:"booked"},
        serviceType:{type:String, enum:["basic", "premium", "full"], required:true},
        cost : {type:String,required:true},
        bookingDate : Date,
        createdAt : Date,
        userId: { type:mongoose.Schema.Types.ObjectId , ref:"User" }
})


const serviceModel = mongoose.model("Service" , serviceSchema)

module.exports = serviceModel;