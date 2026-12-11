const Room = require('../models/Room');
const Booking = require('../models/Booking');
const BlockedDate = require('../models/BlockedDate');
const InventoryHold = require('../models/InventoryHold');

const TOTAL_RESORT_ROOMS = 4;

const getAvailableRooms = async (checkInStr, checkOutStr, excludeSessionToken = null) => {
  const checkIn = new Date(checkInStr);
  const checkOut = new Date(checkOutStr);

  if (isNaN(checkIn) || isNaN(checkOut) || checkOut <= checkIn) {
    throw new Error('Valid compulsory check-in and check-out dates are required.');
  }

  const holdFilter = {
    expiresAt: { $gt: new Date() },
    checkIn: { $lt: checkOut },
    checkOut: { $gt: checkIn },
  };
  if (excludeSessionToken) {
    holdFilter.sessionToken = { $ne: excludeSessionToken };
  }

  const [rooms, overlappingBookings, activeHolds, blocks] = await Promise.all([
    Room.find({ isActive: true }).sort({ pricePerNight: -1, createdAt: 1 }),
    Booking.find({
      bookingStatus: { $in: ['confirmed', 'checked-in'] },
      checkIn: { $lt: checkOut },
      checkOut: { $gt: checkIn },
    }),
    InventoryHold.find(holdFilter),
    BlockedDate.find({
      startDate: { $lt: checkOut },
      endDate: { $gt: checkIn },
    }),
  ]);

  const totalBookedAllRooms = overlappingBookings.reduce((sum, b) => sum + b.roomsBooked, 0);
  const totalHeldAllRooms = activeHolds.reduce((sum, h) => sum + h.roomsHeld, 0);
  const globalBlockedUnits = blocks
    .filter((blk) => !blk.room)
    .reduce((sum, blk) => sum + (Number(blk.unitsBlocked) || TOTAL_RESORT_ROOMS), 0);
  const categoryBlockedUnits = blocks
    .filter((blk) => blk.room)
    .reduce((sum, blk) => sum + (Number(blk.unitsBlocked) || 0), 0);

  const resortRemainingPool = Math.max(
    0,
    TOTAL_RESORT_ROOMS -
      totalBookedAllRooms -
      totalHeldAllRooms -
      globalBlockedUnits -
      categoryBlockedUnits
  );

  const results = rooms.map((room) => {
    const roomIdStr = room._id.toString();

    const bookedUnits = overlappingBookings
      .filter((b) => b.room?.toString() === roomIdStr)
      .reduce((sum, b) => sum + b.roomsBooked, 0);

    const heldUnits = activeHolds
      .filter((h) => h.room?.toString() === roomIdStr)
      .reduce((sum, h) => sum + h.roomsHeld, 0);

    const specificBlockedUnits = blocks
      .filter((blk) => blk.room?.toString() === roomIdStr)
      .reduce((sum, blk) => sum + (Number(blk.unitsBlocked) || 0), 0);

    const categoryAvailable = Math.max(
      0,
      room.totalUnits - bookedUnits - heldUnits - specificBlockedUnits - globalBlockedUnits
    );

    const availableUnits = Math.min(categoryAvailable, resortRemainingPool);

    return {
      ...room.toObject(),
      availableUnits,
    };
  });

  return results;
};

module.exports = { getAvailableRooms };