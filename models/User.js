const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  login_name: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  location: String,
  description: String,
  occupation: String
});

module.exports = mongoose.model('User', userSchema);
