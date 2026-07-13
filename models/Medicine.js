const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  dosage: { type: String },
  time: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Medicine', MedicineSchema);
