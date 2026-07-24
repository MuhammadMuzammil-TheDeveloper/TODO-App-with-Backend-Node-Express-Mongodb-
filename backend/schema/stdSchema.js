import mongoose from "mongoose";

const stdSchema = mongoose.Schema({
    fullName : String,
    email : String,
    password : String
})

const StdModel = mongoose.model("Students", stdSchema)
export default StdModel