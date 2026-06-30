const mongoose = require("mongoose");

const RegisterSchema = new mongoose.Schema({
  firstName: {
    type: String,
  },
  LastName: {
    type: String,
  },
  email: {
    type: String,
  },
  password: {
    type: String,
  },
  confirmPassword: {
    type: String,
  },
});

module.exports = mongoose.model("Register", RegisterSchema);
