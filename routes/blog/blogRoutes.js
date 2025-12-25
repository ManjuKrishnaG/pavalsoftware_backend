const express = require('express');
const router = express.Router();
const blogController = require('../../controllers/blog/blogController');
const auth = require("../../middlewares/auth")

router.post('/blog', auth, blogController.createBlog);

router.get('/blog', blogController.getBlog);

router.get('/blog/:title', blogController.getBlogById);

// router.delete('/blog/:title',auth, blogController.deleteBlog);


router.delete('/blog/:id', auth, blogController.deleteBlog);


router.put('/blog/:id', auth, blogController.editBlog);




module.exports = router;



