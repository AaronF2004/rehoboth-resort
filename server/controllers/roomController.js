const Room = require('../models/Room');
const { getAvailableRooms } = require('../services/availabilityService');
const { calculateStayFare } = require('../services/pricingService');

exports.getAllRooms = async (req, res, next) => {
  try {
    const rooms = await Room.find({ isActive: true });
    res.json({ success: true, rooms });
  } catch (err) {
    next(err);
  }
};

exports.checkAvailability = async (req, res, next) => {
  try {
    const { checkIn, checkOut, roomsBooked = 1, extraBeds = 0, reservationType = 'individual' } = req.query;
    const availableRooms = await getAvailableRooms(checkIn, checkOut);

    const enriched = await Promise.all(
      availableRooms.map(async (room) => {
        const fare = await calculateStayFare({
          room,
          checkInStr: checkIn,
          checkOutStr: checkOut,
          roomsBooked: Number(roomsBooked),
          extraBeds: Number(extraBeds),
          reservationType,
        });
        return { ...room, fare };
      })
    );

    res.json({ success: true, rooms: enriched });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
};

exports.updateRoom = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    if (req.files && req.files.length > 0) {
      const newUrls = req.files.map((f) => f.path);
      updates.$push = { images: { $each: newUrls } };
    }
    const room = await Room.findByIdAndUpdate(req.params.id, updates, { new: true });
    res.json({ success: true, room });
  } catch (err) {
    next(err);
  }
};