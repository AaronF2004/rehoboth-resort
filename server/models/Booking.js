const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingCode: { type: String, required: true, unique: true },
  reservationType: { type: String, enum: ['individual', 'group'], default: 'individual' },
  room: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
  roomsBooked: { type: Number, required: true, min: 1 },
  extraBeds: { type: Number, default: 0 },
  guestName: { type: String, required: true, trim: true },
  guestPhone: { type: String, required: true, trim: true },
  guestEmail: { type: String, trim: true, lowercase: true, default: '' },
  checkIn: { type: Date, required: true },
  checkOut: { type: Date, required: true },
  nights: { type: Number, required: true, min: 1 },
  adults: { type: Number, required: true, min: 1 },
  children: { type: Number, default: 0 },
  mealPreference: {
    advanceFoodRequest: { type: Boolean, default: false },
    dietType: { type: String, enum: ['None', 'Veg', 'Non-Veg', 'Both'], default: 'None' },
    notes: { type: String, default: '' },
  },
  specialRequests: { type: String, default: '' },
  source: { type: String, enum: ['website', 'phone_walkin'], default: 'website' },
  totalAmount: { type: Number, required: true },
  amountPaid: { type: Number, default: 0 },
  balanceDue: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['pending', 'partial', 'paid', 'refunded'], default: 'pending' },
  razorpayOrderId: { type: String, default: '' },
  razorpayPaymentId: { type: String, default: '' },
  bookingStatus: {
    type: String,
    enum: ['confirmed', 'checked-in', 'completed', 'cancelled'],
    default: 'confirmed',
  },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);