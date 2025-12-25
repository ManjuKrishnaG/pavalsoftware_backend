const mongoose = require('mongoose');


const blogSchema = new mongoose.Schema({
  title: { type: String },
  author: { type: String },
  date: { type:String},
  content:{ type:String},
  blog_image: { type: String },
  blog_image_two: { type: String },
  is_active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  created_by: { type: String }

});

const blogModel = mongoose.model('Blog', blogSchema);

module.exports = blogModel;
