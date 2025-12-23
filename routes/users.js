const express = require('express');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const router = express.Router();

router.post('/', async (req, res) => {
  const {
    login_name, password,
    first_name, last_name,
    location, description, occupation
  } = req.body;

  if (!login_name || !password || !first_name || !last_name) {
    return res.status(400).send('Missing required fields');
  }

  const exist = await User.findOne({ login_name });
  if (exist) return res.status(400).send('Login name exists');

  const hash = await bcrypt.hash(password, 10);

  const user = await User.create({
    login_name,
    password: hash,
    first_name,
    last_name,
    location,
    description,
    occupation
  });

  res.json({ login_name: user.login_name });
});

module.exports = router;
