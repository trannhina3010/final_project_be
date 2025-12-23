const express = require('express');
const Photo = require('../models/Photo');

const router = express.Router();

router.post('/commentsOfPhoto/:photo_id', async (req, res) => {
  const { comment } = req.body;
  if (!comment || !comment.trim()) return res.sendStatus(400);

  const photo = await Photo.findById(req.params.photo_id);
  if (!photo) return res.sendStatus(400);

  photo.comments.push({
    comment,
    date_time: new Date(),
    user_id: req.session.user._id
  });

  await photo.save();
  res.json(photo);
});

module.exports = router;
