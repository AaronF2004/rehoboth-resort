const {
  createTemporaryHold,
  releaseTemporaryHold,
  finalizeOnlineBooking,
  findBookingByCode,
  cancelGuestReservation,
} = require('../services/bookingService');

exports.holdInventory = async (req, res, next) => {
  try {
    const hold = await createTemporaryHold(req.body);
    res.json({ success: true, holdId: hold._id, expiresAt: hold.expiresAt });
  } catch (err) {
    next(err);
  }
};

exports.releaseHold = async (req, res, next) => {
  try {
    await releaseTemporaryHold(req.body?.sessionToken);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

exports.createBooking = async (req, res, next) => {
  try {
    const booking = await finalizeOnlineBooking(req.body);
    res.status(201).json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

exports.getBookingByCode = async (req, res, next) => {
  try {
    const booking = await findBookingByCode(req.params.code);
    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

exports.cancelBookingByGuest = async (req, res, next) => {
  try {
    const booking = await cancelGuestReservation(req.body);
    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};