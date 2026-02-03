import postModel from "../../Database/Models/post.model.js";

export const getAllPosts = async (req, res) => {
    let id = req.user._id;
    const posts = await postModel.find({userId :id});
    res.status(200).json(posts);
};

export const createPost = async (req, res) => {
    req.body.userId = req.user._id;
    let post = await postModel.insertMany(req.body)
    res.status(201).json({ message: " created successfully" ,data:post});
};


export const updatePost = async (req, res) => {
    let id = req.params.id;
    const updated = await postModel.findByIdAndUpdate(id,req.body,{ new: true } );
    if (!updated) 
        return res.status(404).json({ message: "post not found" });
    else
       res.status(200).json(updated);
};


export const deletePost = async (req, res) => {
    let id = req.params.id;
    const deleted = await postModel.findByIdAndDelete(id);
    if (!deleted) 
        return res.status(404).json({ message: "post not found" });
    else
       res.status(200).json({ message: " deleted successfully" });
};