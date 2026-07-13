const express = require('express');
const router = express.Router();
const Medicine = require('../../models/Medicine');

// @route   PUT /:id
// @desc    Update a Medicine record
router.put('/:id', async (req, res) => {
  try {
    const updated = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Medicine not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
