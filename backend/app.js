const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

let posts = [];

app.post("/upload", upload.single("image"), (req, res) => {
  console.log("BODY:", req.body);
  console.log("FILE:", req.file);

  if (!req.file) {
    console.log("NO FILE RECEIVED");
    return res.status(400).json({ error: "No file" });
  }

  const image = `http://localhost:5000/uploads/${req.file.filename}`;
  const caption = req.body.caption;

  posts.push({ image, caption });

  console.log("POST SAVED");

  res.json({ success: true });
});

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});