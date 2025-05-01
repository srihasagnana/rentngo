const express = require('express');
const rentalApp = express.Router();
const Rental = require('../models/rental');

rentalApp.get('/rentals', async (req, res) => {
  try {
    const rentals = await Rental.find();
    res.send({ message: "Rentals fetched", payload: rentals });
  } catch (err) {
    res.status(500).send({ message: "Failed to fetch rentals", error: err.message });
  }
});

rentalApp.post('/rental', async (req, res) => {
  try {
    const newRental = new Rental(req.body);
    const rentalDoc = await newRental.save();
    res.send({ message: "Rental created", payload: rentalDoc });
  } catch (err) {
    res.status(500).send({ message: "Rental creation failed", error: err.message });
  }
});

module.exports = rentalApp;
