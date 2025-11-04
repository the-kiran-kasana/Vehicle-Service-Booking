const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

        username: {type:String,required:true},
        email: {type:String,required:true,unique:true},
        password: {type:String,required:true},
        role:{type:String, enum:["admin" , "user"], required:true , default:"user"},
//        profileId:{type:Number}
        createdAt : {type:Date};

})

const userModel = mongoose.model("User" , userSchema)

module.exports = userModel;