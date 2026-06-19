const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
    trim: true
  },

  content: {
    type: String,
    required: true
  },

  summary: {
    type: String,
    maxlength: 300
  },

  coverImage: {
    type: String,
    default: ''
  },

  tags: [{
    type: String
  }],

  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],

  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'published'
  },

  views: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);