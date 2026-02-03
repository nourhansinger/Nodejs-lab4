import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name :{
            type:String,
            required : true,
            minlength : 3
        },
        email :{
            type: String,
            required : true,
            unique : true
        },
        password :{
            type: String,
            required : true,
        },
        age:
        {
            type : Number
        }
    },
    {
        timestamps : true,
        versionKey : false
    }
)

const userModel = mongoose.model("User",userSchema);

export default userModel;