const mongoose = require('mongoose');

const seasonalRateSchema = new mongoose.Schema({
  title: { type: String, required: true },
  room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', default: null },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  multiplier: { type: Number, default: 1.2 },
  fixedNightlyPrice: { type: Number, default: null },
}, { timestamps: true });

module.exports = mongoose.model('SeasonalRate', seasonalRateSchema);