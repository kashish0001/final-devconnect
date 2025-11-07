import express from "express";
import {
  getPosts,
  createPost,
  likePost,
  commentOnPost,
} from "../controllers/postsController.js";

const router = express.Router();

router.get("/", getPosts);             // Get all posts
router.post("/", createPost);          // Create post
router.put("/:id/like", likePost);     // Like/unlike post
router.post("/:id/comment", commentOnPost);  // Comment on post

export default router;
