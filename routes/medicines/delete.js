const express = require('express');
const router = express.Router();
const Medicine = require('../../models/Medicine');

// @route   DELETE /:id
// @desc    Delete a Medicine record
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Medicine.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Medicine not found' });
    res.json({ message: 'Medicine deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
