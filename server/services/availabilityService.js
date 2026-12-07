const Room = require('../models/Room');
const Booking = require('../models/Booking');
const BlockedDate = require('../models/BlockedDate');
const InventoryHold = require('../models/InventoryHold');

const getAvailableRooms = async (checkInStr, checkOutStr) => {
  const checkIn = new Date(checkInStr);
  const checkOut = new Date(checkOutStr);

  if (isNaN(checkIn) || isNaN(checkOut) || checkOut <= checkIn) {
    throw new Error('Valid compulsory check-in and check-out dates are required.');
  }

  const rooms = await Room.find({ isActive: true });
  const results = [];

  for (const room of rooms) {
    const overlappingBookings = await Booking.find({
      room: room._id,
      bookingStatus: { $in: ['confirmed', 'checked-in'] },
      checkIn: { $lt: checkOut },
      checkOut: { $gt: checkIn },
    });

    const bookedUnits = overlappingBookings.reduce((sum, b) => sum + b.roomsBooked, 0);

    const activeHolds = await InventoryHold.find({
      room: room._id,
      expiresAt: { $gt: new Date() },
      checkIn: { $lt: checkOut },
      checkOut: { $gt: checkIn },
    });
    const heldUnits = activeHolds.reduce((sum, h) => sum + h.roomsHeld, 0);

    const blocks = await BlockedDate.find({
      $or: [{ room: room._id }, { room: null }],
      startDate: { $lt: checkOut },
      endDate: { $gt: checkIn },
    });
    const blockedUnits = blocks.reduce((sum, blk) => sum + blk.unitsBlocked, 0);

    const availableUnits = Math.max(0, room.totalUnits - bookedUnits - heldUnits - blockedUnits);

    results.push({
      ...room.toObject(),
      availableUnits,
    });
  }

  return results;
};

module.exports = { getAvailableRooms };