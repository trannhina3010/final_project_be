const mongoose = require('mongoose');

const photoSchema = new mongoose.Schema({
  file_name: String,
  date_time: Date,
  user_id: mongoose.Schema.Types.ObjectId,
  comments: [{
    comment: String,
    date_time: Date,
    user_id: mongoose.Schema.Types.ObjectId
  }]
});

module.exports = mongoose.model('Photo', photoSchema);
