const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  tagline: { type: String, default: 'Spacious AC Retreat near Malvan Coast' },
  description: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  weekendPricePerNight: { type: Number, required: true },
  extraBedPrice: { type: Number, default: 500 },
  maxAdults: { type: Number, required: true, default: 4 },
  maxExtraBeds: { type: Number, default: 2 },
  totalUnits: { type: Number, required: true, default: 4 },
  amenities: [{ type: String }],
  images: [{ type: String }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Room', roomSchema);