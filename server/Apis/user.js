const express = require('express');
const userApp = express.Router();
const User = require('../models/userModel');

userApp.get('/users', async (req, res) => {
  try {
    const users = await User.find();
    res.send({ message: "Users retrieved", payload: users });
  } catch (err) {
    res.status(500).send({ message: "Error fetching users", error: err.message });
  }
});

userApp.post('/user', async (req, res) => {
  try {
    console.log("📥 Incoming POST /user request:", req.body);
    const newUser = new User(req.body);
    const savedUser = await newUser.save();
    res.send({ message: "User created", payload: savedUser });
  } catch (err) {
    console.error("❌ Error in POST /user:", err);
    res.status(500).send({ message: "Failed to create user", error: err.message });
  }
});


userApp.put('/user/update', async (req, res) => {
  try {
    const updatedUser = await User.findOneAndUpdate(
      { email: req.body.email },
      { phone: req.body.phone, address: req.body.address },
      { new: true }
    );
    if (!updatedUser) return res.status(404).send({ message: "User not found" });
    res.send({ message: "User updated", payload: updatedUser });
  } catch (err) {
    res.status(500).send({ message: "Update failed", error: err.message });
  }
});

module.exports = userApp;
