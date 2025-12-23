const express = require('express');
const multer = require('multer');
const { v4: uuid } = require('uuid');
const Photo = require('../models/Photo');

const router = express.Router();

const storage = multer.diskStorage({
  destination: 'images/',
  filename: (req, file, cb) => {
    const name = uuid() + file.originalname.slice(file.originalname.lastIndexOf('.'));
    cb(null, name);
  }
});

const upload = multer({ storage });

/* GET photos of user */
router.get('/photosOfUser/:id', async (req, res) => {
  const photos = await Photo.find({ user_id: req.params.id });
  res.json(photos);
});

/* POST new photo */
router.post('/photos/new', upload.single('photo'), async (req, res) => {
  if (!req.file) return res.sendStatus(400);

  const photo = await Photo.create({
    file_name: req.file.filename,
    date_time: new Date(),
    user_id: req.session.user._id,
    comments: []
  });

  res.json(photo);
});

module.exports = router;
