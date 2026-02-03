import express from 'express';
import { getAllPosts , createPost , updatePost,deletePost} from "./post.controller.js";
import  { authorization } from '../../Middleware/authorization.js'


const postRouter = express.Router();

postRouter.get("/posts",authorization,getAllPosts);
postRouter.post("/createPost",authorization,createPost);
postRouter.put("/updatePost/:id",authorization,updatePost);
postRouter.delete("/deletePost/:id",authorization,deletePost);


export default postRouter;