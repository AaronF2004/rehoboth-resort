const mongoose = require('mongoose');

const inventoryHoldSchema = new mongoose.Schema({
  room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  roomsHeld: { type: Number, required: true, min: 1 },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  sessionToken: { type: String, required: true },
  expiresAt: { type: Date, default: () => new Date(Date.now() + 10 * 60 * 1000), index: { expires: 0 } },
}, { timestamps: true });

module.exports = mongoose.model('InventoryHold', inventoryHoldSchema);