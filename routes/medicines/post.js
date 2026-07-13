const express = require('express');
const router = express.Router();
const Medicine = require('../../models/Medicine');

// @route   POST /
// @desc    Create a new Medicine record
router.post('/', async (req, res) => {
  try {
    const item = new Medicine(req.body);
    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
