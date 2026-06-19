const express = require('express');
const router = express.Router();
const Comment = require('../models/Comment');
const { protect } = require('../middleware/authMiddleware');
// GET /api/comments/:postId
router.get('/:postId', async (req, res) => {
const comments = await Comment.find({ post: req.params.postId })
.populate('author', 'username avatar')
.sort({ createdAt: -1 });
res.json(comments);
});
// POST /api/comments/:postId (protected)
router.post('/:postId', protect, async (req, res) => {
const comment = await Comment.create({
post: req.params.postId,
author: req.user._id,
content: req.body.content
});
await comment.populate('author', 'username avatar');
res.status(201).json(comment);
});
// DELETE /api/comments/:id (protected)
router.delete('/:id', protect, async (req, res) => {
const c = await Comment.findById(req.params.id);
if (!c) return res.status(404).json({ message: 'Not found' });
if (c.author.toString() !== req.user._id.toString())
return res.status(403).json({ message: 'Not authorized' });
await c.deleteOne();
res.json({ message: 'Deleted' });
});
module.exports = router;