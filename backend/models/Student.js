const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  course: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true,
    minlength: 10
  }
});

module.exports = mongoose.model("Student", studentSchema);