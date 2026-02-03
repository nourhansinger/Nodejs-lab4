import express from 'express';
import { dbConnection } from './Database/dbConnection.js';
import userModel from './Database/Models/user.model.js';
import userRouter from './Modules/users/user.routes.js';
import postModel from './Database/Models/post.model.js';
import postRouter from './Modules/posts/post.routes.js';
import commentModel from './Database/Models/comment.model.js';
import commentRouter from './Modules/comments/comment.routes.js';

const app = express();
app.use(express.json());
app.use(userRouter);
app.use(postRouter);
app.use(commentRouter);

dbConnection;
userModel;
postModel;
commentModel;


app.listen(3000,(err) =>
{
    if(err)
        console.log("error in creating server");
    else
        console.log("server running on port 3000");
})