const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
    },
    password:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true
    },
    aadharNumber:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["user", "admin"],
        default:"user"
    },
    hasVoted: {
    type: Boolean,
    default: false
}

   
})

const User = mongoose.model("User",userSchema);

module.exports = User;