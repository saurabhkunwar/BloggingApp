const { Router } = require("express");
const User = require("../models/usermodel");
const multer = require("multer");
const mongoose=require('mongoose')
const Blog = require("../models/blog");
const path = require("path");
const { publicDecrypt } = require("crypto");
const Comment = require("../models/comment");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.resolve(`./public/uploads/`));
  },
  filename: function (req, file, cb) {
    const fileName = `${Date.now()}-${file.originalname}`;

    cb(null, fileName);
  },
});

const upload = multer({ storage: storage });

const router = Router();
router.get("/", (req, res) => {
  return res.render("home");
});

router.get("/add-new", (req, res) => {
  return res.render("addblog", {
    user: req.user,
  });
});
router.get('/:blogId',async (req,res)=>{
  const blog=await Blog.findById(req.params.blogId).populate('createdby');
  const comments=await  Comment.find({blogId:req.params.blogId}).populate('createdby')
  
  console.log('comments',comments);
  console.log('blog',blog)
  return res.render('blog',{
    user:req.user,
    blog,
    comments,
  })
})
router.post('/comment/:blogId', async (req, res) => {
  try {
    const blogId = req.params.blogId;
    console.log('req.user:', req.user); // Check if req.user is available
    console.log('req.body.content:', req.body.content); // Check if content is passed

    await Comment.create({
      content: req.body.content,
      blogId:  new mongoose.Types.ObjectId(blogId), // Cast blogId to ObjectId
      createdby: req.user._id,
    });
    
    return res.redirect(`/blog/${blogId}`);
  } catch (err) {
    console.error(err); // This will print the full error stack to the console
    return res.status(500).send('Error adding comment');
  }
});


router.post("/", upload.single("CoverImage"), async (req, res) => {
  const { title, body } = req.body;
  const blog = await Blog.create({
    title,
    body,
    createdby: req.user._id, 
    coverImageURL: `/uploads/${req.file.filename}`,
  });
  return res.redirect(`/blog/${blog._id}`);
});

module.exports = router;
