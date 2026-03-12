import express from "express";
import { getAll, posts } from "../controllers/postController.js";

const router = express.Router();

router.get("/", getAll);

router.get("/:id", (req, res, next) => {
  const data = posts.find((post) => post.id === parseInt(req.params.id));

  if (!data) {
    const error = new Error(`No post found with id ${req.params.id}`);
    error.status = 404;
    next(error);
  }
  res.status(200).json(data);
});

router.post("/", (req, res, next) => {
  const newPost = {
    id: posts.length + 1,
    title: req.body.title,
  };
  if (!newPost.title) {
    const error = new Error("Title is required");
    error.status = 400;
    return next(error);
  }
  posts.push(newPost);
  res.json({ message: "Post created successfully", data: newPost });
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    return res.json({ message: "No post with the specified id" });
  }
  post.title = req.body.title;
  res.json(post);
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const post = posts.find((post) => post.id === id);
  if (!post) {
    return res.json({
      message: "No post found with the specified id to delete",
    });
  }
  posts = posts.filter((post) => post.id !== id);
  res.json(posts);
});

export default router;
