const express = require("express");
const router = express.Router();
const Register = require("../models/register");

router.post("/register", async (req, res) => {
  const { firstName, lastName, email, password, confirmPassword } = req.body;

  const register = new Register({
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
  });

  try {
    const newUser = await register.save();
    res
      .status(201)
      .json({ message: "User registered successfully", userData: newUser });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
