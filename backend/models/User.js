const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  phone: {
    type: String,
    required: true
  },

  password: {
    type: String,
    required: true
  },

  state: {
    type: String,
    required: true
  },

  city: {
    type: String,
    required: true
  },

  residencyProof: {
    type: String
  },

  isVerified: {
    type: Boolean,
    default: false
  },

  role: {
    type: String,
    default: "applicant"
  }

}, {
  timestamps: true
});

module.exports = mongoose.model("User", userSchema);