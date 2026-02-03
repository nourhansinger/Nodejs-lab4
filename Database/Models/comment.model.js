import mongoose from "mongoose";

const commentSchema = new mongoose.Schema(
    {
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
        },
        postId :
        {
            type:mongoose.Types.ObjectId,
            ref : "Post",
            required: true
        }        

    },
    {
        timestamps : true,
        versionKey : false
    }

)

const commentModel = mongoose.model("Comment",commentSchema)

export default commentModel;