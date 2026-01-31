const mongoose = require("mongoose");

const electionSchema = new mongoose.Schema({
    electionTitle:{
        type:String,
        required:true
    },
    candidates:[{
        candidateName:{
            type:String,
            required:true
        },
        party:{
            type:String,
            required:true
        },
        votes:{
            type:Number,
            default:0
        }

    }]
},{timestamps:true})

const Election = mongoose.model("Election", electionSchema);

module.exports = Election;