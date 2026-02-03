import commentModel from "../../Database/Models/comment.model.js";
import postModel from "../../Database/Models/post.model.js";

export const getAllComments = async (req, res) => {
      let id = req.params.postId;
      const posts = await commentModel.find({postId :id});
      res.status(200).json(posts);
  };

export const createComment = async (req, res) => {
    req.body.userId = req.user._id;
    req.body.postId = req.params.postId;
    let post = await postModel.findById(req.params.postId);
    if (!post)
        return res.status(404).json({ message: "Post not found" });
    else {
        let comment = await commentModel.insertMany(req.body)
        res.status(201).json({ message: " created successfully", data: comment });
    }

};

export const updateComment = async (req, res) => {
    let id = req.params.id;
    const updated = await commentModel.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated)
        return res.status(404).json({ message: "Comment not found" });
    else
        res.status(200).json(updated);
};

export const deleteComment = async (req, res) => {
    let id = req.params.id;
    const deleted = await commentModel.findByIdAndDelete(id);
    if (!deleted)
        return res.status(404).json({ message: "Comment not found" });
    else
        res.status(200).json({ message: " deleted successfully" });
};