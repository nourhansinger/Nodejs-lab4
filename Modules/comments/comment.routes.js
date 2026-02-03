import express from "express";
import { authorization } from "../../Middleware/authorization.js";
import { createComment,updateComment, deleteComment, getAllComments } from "./comment.controller.js";

const commentRouter = express.Router();

commentRouter.post("/createComment/:postId", authorization, createComment);
commentRouter.put("/updateComment/:id", authorization, updateComment);
commentRouter.delete("/deleteComment/:id", authorization, deleteComment);
commentRouter.get("/comments/:postId",authorization, getAllComments);

export default commentRouter;
