const express = require('express');
const router = express.Router();
const Medicine = require('../../models/Medicine');

// @route   GET /
// @desc    Get all Medicine records
router.get('/', async (req, res) => {
  try {
    const items = await Medicine.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /:id
// @desc    Get single Medicine record
router.get('/:id', async (req, res) => {
  try {
    const item = await Medicine.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Medicine not found' });
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
