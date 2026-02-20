const express = require('express');
const multer = require('multer');
const path = require('path');

const router = express.Router();

let posts = [];

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });

router.get('/posts', (req, res) => {
  res.json(posts);
});

router.post('/posts', upload.single('image'), (req, res) => {
  const post = {
    id: posts.length + 1,
    caption: req.body.caption,
    imageUrl: `http://localhost:5000/uploads/${req.file.filename}`,
    likes: 0,
    comments: []
  };

  posts.push(post);
  res.status(201).json(post);
});

router.put('/posts/:id/like', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  post.likes++;
  res.json(post);
});

router.post('/posts/:id/comment', (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  post.comments.push(req.body.comment);
  res.json(post);
});

module.exports = router;