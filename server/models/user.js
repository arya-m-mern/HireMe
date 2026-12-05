const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ['student', 'recruiter'],
      required: true,
    },
    profileImage: String,
    resume: String,
    bio: String,
    location: String,
    github: String,
    linkedin: String,
    skills: [String],
    education: [
      {
        degree: String,
        institute: String,
        year: String,
      },
    ],
    experience: [
      {
        role: String,
        company: String,
        duration: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
