const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },

  password: {
    type: String,
    required: true,
    minlength: 6
  },

  avatar: {
    type: String,
    default: 'https://i.pravatar.cc/150'
  },

  bio: {
    type: String,
    default: ''
  },

  role: {
    type: String,
    enum: ['user', 'author', 'admin'],
    default: 'author'
  },

  followers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],

  following: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }]

}, { timestamps: true });
// Hash password before saving

userSchema.pre('save', async function () {

  if (!this.isModified('password')) return;

  this.password = await bcrypt.hash(this.password, 10);

});
// Compare entered password with hashed
userSchema.methods.matchPassword = async function(entered) {
return await bcrypt.compare(entered, this.password);
};
module.exports = mongoose.model('User', userSchema);