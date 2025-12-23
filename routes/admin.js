const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');
const asyncHandler = require('../middleware/asyncHandler');

const router = express.Router();

router.post('/login', asyncHandler(async (req, res) => {
  const { login_name, password } = req.body;
  if (!login_name || !password) return res.sendStatus(400);

  const user = await User.findOne({ login_name });
  if (!user) return res.sendStatus(400);

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.sendStatus(400);

  req.session.user = {
    _id: user._id,
    first_name: user.first_name,
    login_name: user.login_name
  };

  res.json(req.session.user);
}));

router.post('/logout', (req, res) => {
  if (!req.session.user) return res.sendStatus(400);
  req.session.destroy();
  res.sendStatus(200);
});

module.exports = router;
