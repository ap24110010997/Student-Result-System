const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  rollNumber: { type: String, unique: true },
  name: String,
  semester: Number,
  subjects: [
    {
      subjectName: String,
      marks: Number,
      grade: String
    }
  ],
  gpa: Number
});

module.exports = mongoose.model("Result", resultSchema);