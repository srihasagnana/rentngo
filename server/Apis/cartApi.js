const express = require('express');
const cartApp = express.Router();
const Cart = require('../models/cartmodal');

// Add item to cart
cartApp.post('/add', async (req, res) => {
  try {
    const { userId, productId, quantity = 1 } = req.body;

    // Find existing cart or create new one
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [{ productId, quantity }] });
    } else {
      // Check if product already exists in cart
      const existingItemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (existingItemIndex >= 0) {
        cart.items[existingItemIndex].quantity += quantity;
      } else {
        cart.items.push({ productId, quantity });
      }
    }

    await cart.save();
    res.status(201).send({ message: "Item added to cart", payload: cart });
  } catch (err) {
    res.status(500).send({ message: "Failed to add to cart", error: err.message });
  }
});

// Get user's cart
cartApp.get('/:userId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId })
                           .populate('items.productId');

    if (!cart) {
      return res.send({ message: "Cart is empty", payload: { items: [] } });
    }

    res.send({ message: "Cart fetched", payload: cart });
  } catch (err) {
    res.status(500).send({ message: "Failed to fetch cart", error: err.message });
  }
});

// Remove item from cart
cartApp.delete('/remove/:userId/:productId', async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.status(404).send({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      item => item.productId.toString() !== req.params.productId
    );

    await cart.save();
    res.send({ message: "Item removed from cart", payload: cart });
  } catch (err) {
    res.status(500).send({ message: "Failed to remove item", error: err.message });
  }
});

module.exports = cartApp;
