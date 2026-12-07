const mongoose = require('mongoose');

const blockedDateSchema = new mongoose.Schema({
  room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', default: null },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  unitsBlocked: { type: Number, default: 4 },
  reason: { type: String, default: 'Offline Group Buyout / Maintenance' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('BlockedDate', blockedDateSchema);