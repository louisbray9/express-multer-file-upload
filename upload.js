const express = require('express');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});

const upload = multer({ storage });
const app = express();

app.post('/upload', upload.single('file'), (req, res) => {
  res.json({ file: req.file });
});
app.listen(3000);
