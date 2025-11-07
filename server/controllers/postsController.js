import Post from "../models/Post.js";

// 🟢 Get all posts
export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("user", "name email")
      .populate("comments.user", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (err) {
    console.error("Error fetching posts:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🟢 Create a new post
export const createPost = async (req, res) => {
  try {
    const { text, image, user } = req.body;
    const newPost = new Post({ text, image, user });
    await newPost.save();

    res.status(201).json(newPost);
  } catch (err) {
    console.error("Error creating post:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🟢 Like a post
export const likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (post.likes.includes(req.body.userId)) {
      post.likes = post.likes.filter(id => id.toString() !== req.body.userId);
    } else {
      post.likes.push(req.body.userId);
    }

    await post.save();
    res.status(200).json({ likes: post.likes.length });
  } catch (err) {
    console.error("Error liking post:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🟢 Comment on a post
export const commentOnPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const comment = {
      user: req.body.userId,
      text: req.body.text,
    };

    post.comments.push(comment);
    await post.save();

    res.status(201).json(post.comments);
  } catch (err) {
    console.error("Error commenting on post:", err);
    res.status(500).json({ message: "Server error" });
  }
};
