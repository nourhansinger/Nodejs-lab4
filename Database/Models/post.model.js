import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
    {
        title :
        {
            type: String,
            required : true,
        },
        content :
        {
            type: String,
            required : true,
        },
        userId :
        {
            type:mongoose.Types.ObjectId,
            ref : "User",
            required: true
        }    
    },
    {
        timestamps : true,
        versionKey : false
    }

)

const postModel = mongoose.model("Post",postSchema)

export default postModel;