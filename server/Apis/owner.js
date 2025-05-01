const express = require('express');
const OwnerProduct = require('../models/owner');  // Correct the model file name
const User = require('../models/userModel');
const ownerApp = express.Router();

ownerApp.use(express.json());

// Validate owner ID
const validateOwnerId = async (ownerId) => {
  const ownerExists = await User.findById(ownerId);
  if (!ownerExists) throw new Error("Invalid ownerId. No user found.");
  return ownerExists;
};

// GET all rental products
ownerApp.get('/rentals', async (req, res) => {
  try {
    const rentalProducts = await OwnerProduct.find({})
      .populate('ownerId', 'username phone email -_id');

    res.status(200).json({ message: "Rental products fetched", payload: rentalProducts });
  } catch (err) {
    res.status(400).json({ code: "INVALID_OWNER_ID", message: err.message });
  }
});
ownerApp.post('/owner', async (req, res) => {
  try {
    console.log("📥 Incoming owner product data:", req.body); // Debug
    const newProduct = new OwnerProduct(req.body);
    const saved = await newProduct.save();
    res.send({ message: "Product added", payload: saved });
  } catch (err) {
    console.error("❌ Backend error:", err); // Shows full stack
    res.status(500).send({ message: "Error saving product", error: err.message });
  }
});



ownerApp.delete('/ownerproduct/:productId', async (req, res) => {
  const { productId } = req.params;
  const { ownerId } = req.body;

  try {
    await validateOwnerId(ownerId);
    const product = await OwnerProduct.findById(productId);
    if (!product) return res.status(404).json({ code: "PRODUCT_NOT_FOUND", message: "Not found" });

    if (product.ownerId.toString() !== ownerId) {
      return res.status(403).json({ code: "FORBIDDEN", message: "Unauthorized" });
    }

    await OwnerProduct.findByIdAndDelete(productId);
    res.status(200).json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ code: "INTERNAL_SERVER_ERROR", message: err.message });
  }
});

module.exports = ownerApp;
