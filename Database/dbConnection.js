import mongoose from "mongoose";

export const dbConnection = mongoose.connect('mongodb://127.0.0.1:27017/lab4')
.then (()=> {
    console.log("Database connected");
}).catch (()=>
{
    console.log("Error in connection");
})