const express = require('express');
const upload = require('../config/multer');
const router = express.Router();

router.post('/', upload.single('file'), (req, res) => {
  res.json({ file: req.file.filename });
});
module.exports = router;
