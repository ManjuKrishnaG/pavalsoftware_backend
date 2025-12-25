const multer = require("multer");
const path = require("path");
const fs = require("fs");
const blogModel = require("../../models/blogModel/blog");
const blogImageUploadService = require("../../services/blogImageUploadService");

exports.createBlog = [
  blogImageUploadService.fields([
    { name: "blog_image", maxCount: 1 },
    { name: "blog_image_two", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const blog_image = req.files["blog_image"]?.[0];
      const blog_image_two = req.files["blog_image_two"]?.[0];

      const imageUrl = blog_image?.location || null;
      const imageUrlTwo = blog_image_two?.location || null;

      if (!imageUrl || !imageUrlTwo) {
        return res.status(400).json({
          success: false,
          message: "One or both image files are missing.",
        });
      }

      const newBlog = new blogModel({
        title: req.body.title,
        author: req.body.author,
        date: req.body.date,
        content: req.body.content,
        blog_image: imageUrl,
        blog_image_two: imageUrlTwo,
      });

      const data = await newBlog.save();

      res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Blog Uploaded Successfully",
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        statusCode: 500,
        message: "Error adding blog",
        error: error.message,
      });
    }
  },
];


exports.getBlog = async (req, res) => {
  try {
    let { page = 1, limit = 10, search = '' } = req.query;
    
    // Convert page and limit to numbers and validate
    page = Math.max(1, parseInt(page)) || 1;
    limit = Math.max(1, parseInt(limit)) || 10;

    // Create search query
    const searchQuery = search 
      ? {
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { author: { $regex: search, $options: 'i' } },
            { content: { $regex: search, $options: 'i' } }
          ]
        }
      : {};

    // Get total count of matching blogs
    const total = await blogModel.countDocuments(searchQuery);

    // Get paginated blog data
    const blogData = await blogModel.find(searchQuery)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Blogs fetched successfully",
      blogData,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalItems: total,
        itemsPerPage: limit
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error fetching blogs',
      error: error.message
    });
  }
};

exports.getBlogById = async (req, res) => {
  try {
    const title = req.params.title;
    const blogData = await blogModel.findOne({
      title: {
        $regex: title.replace(/-/g, ' '),
        $options: 'i'
      }
    });

    if (!blogData) {
      return res.status(404).json({
        success: false,
        statusCode: 404, message: "Blog Data Not Found"
      });
    }

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Blog fetching Successfully",
      blogData
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error fetching blog',
      error: error.message
    })
  }
}

exports.deleteBlog = async (req, res) => {
  try {
    const blogId = req.params.id;
    const blogData = await blogModel.findById(blogId);

    if (!blogData) {
      return res.status(404).json({
        success: false,
        statusCode: 404, message: "Blog Data Not Found"
      });
    }

    await blogModel.findByIdAndDelete(blogId);

    res.status(200).json({
      success: true,
      statusCode: 200,
      message: "Blog Data Deleted Successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      statusCode: 500,
      message: 'Error deleting blog',
      error: error.message
    })
  }
};

exports.editBlog = [
  blogImageUploadService.fields([
    { name: "blog_image", maxCount: 1 },
    { name: "blog_image_two", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const blogId = req.params.id;
      const blogData = await blogModel.findById(blogId);

      if (!blogData) {
        return res.status(404).json({
          success: false,
          statusCode: 404,
          message: "Blog Data Not Found",
        });
      }

      // Update text fields
      blogData.title = req.body.title || blogData.title;
      blogData.author = req.body.author || blogData.author;
      blogData.date = req.body.date || blogData.date;
      blogData.content = req.body.content || blogData.content;

      // Update image fields if new images are uploaded
      const blog_image = req.files["blog_image"]?.[0];
      const blog_image_two = req.files["blog_image_two"]?.[0];

      if (blog_image) {
        blogData.blog_image = blog_image.location;
      }

      if (blog_image_two) {
        blogData.blog_image_two = blog_image_two.location;
      }

      const data = await blogData.save();

      res.status(200).json({
        success: true,
        statusCode: 200,
        message: "Blog Updated Successfully",
        data,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        statusCode: 500,
        message: "Error updating blog",
        error: error.message,
      });
    }
  },
];

