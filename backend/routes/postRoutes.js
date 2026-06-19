const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const { protect } = require('../middleware/authMiddleware');
// GET /api/posts — get all published posts
router.get('/', async (req, res) => {
try {
const { tag, search, page = 1, limit = 10 } = req.query;
let query = { status: 'published' };
if (tag) query.tags = tag;
if (search) query.title = { $regex: search, $options: 'i' };
const posts = await Post.find(query)
.populate('author', 'username avatar')
.sort({ createdAt: -1 })
.skip((page - 1) * limit)
.limit(Number(limit));
const total = await Post.countDocuments(query);
res.json({ posts, total, pages: Math.ceil(total / limit) });
} catch (err) { res.status(500).json({ message: err.message }); }
});
// GET /api/posts/:id — get single post
router.get('/:id', async (req, res) => {
try {
const post = await Post.findById(req.params.id)
.populate('author', 'username avatar bio');
if (!post) return res.status(404).json({ message: 'Post not found' });
post.views += 1;
await post.save();
res.json(post);
} catch (err) { res.status(500).json({ message: err.message }); }
});
// POST /api/posts — create post (protected)
router.post('/', protect, async (req, res) => {
try {
const post = await Post.create({ ...req.body, author: req.user._id });
res.status(201).json(post);
} catch (err) { res.status(400).json({ message: err.message }); }
});
// PUT /api/posts/:id — update post (only author)
router.put('/:id', protect, async (req, res) => {
    try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Not found' });
if (post.author.toString() !== req.user._id.toString())
return res.status(403).json({ message: 'Not authorized' });
const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
res.json(updated);
} catch (err) { res.status(400).json({ message: err.message }); }
});
// DELETE /api/posts/:id (only author)
router.delete('/:id', protect, async (req, res) => {
try {
const post = await Post.findById(req.params.id);
if (!post) return res.status(404).json({ message: 'Not found' });
if (post.author.toString() !== req.user._id.toString())
return res.status(403).json({ message: 'Not authorized' });
await post.deleteOne();
res.json({ message: 'Post deleted' });
} catch (err) { res.status(500).json({ message: err.message }); }
});
// POST /api/posts/:id/like — toggle like
router.post('/:id/like', protect, async (req, res) => {
try {
const post = await Post.findById(req.params.id);
const idx = post.likes.indexOf(req.user._id);
if (idx === -1) post.likes.push(req.user._id);
else post.likes.splice(idx, 1);
await post.save();
res.json({ likes: post.likes.length });
} catch (err) { res.status(500).json({ message: err.message }); }
});
module.exports = router;