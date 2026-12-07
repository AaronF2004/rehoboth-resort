const Booking = require('../models/Booking');
const InventoryHold = require('../models/InventoryHold');
const { getAvailableRooms } = require('./availabilityService');
const { calculateStayFare } = require('./pricingService');
const { generateBookingCode } = require('../utils/bookingCodeGenerator');
const { notifyBookingConfirmed, notifyBookingCancelled } = require('./notificationService');

const createTemporaryHold = async ({ roomId, roomsBooked, checkIn, checkOut, sessionToken }) => {
  await InventoryHold.deleteMany({ sessionToken });

  const availableList = await getAvailableRooms(checkIn, checkOut);
  const target = availableList.find((r) => r._id.toString() === roomId);

  if (!target || target.availableUnits < roomsBooked) {
    const err = new Error('Selected rooms are no longer available for these dates.');
    err.statusCode = 409;
    throw err;
  }

  return InventoryHold.create({
    room: roomId,
    roomsHeld: roomsBooked,
    checkIn: new Date(checkIn),
    checkOut: new Date(checkOut),
    sessionToken,
  });
};

const finalizeOnlineBooking = async (payload) => {
  const {
    roomId,
    roomsBooked,
    extraBeds = 0,
    reservationType = 'individual',
    guestName,
    guestPhone,
    guestEmail,
    checkIn,
    checkOut,
    adults,
    children = 0,
    mealPreference,
    specialRequests,
    amountPaid = 0,
    razorpayOrderId = '',
    razorpayPaymentId = '',
    sessionToken,
  } = payload;

  if (!checkIn || !checkOut) {
    const err = new Error('Check-in and Check-out dates are compulsory.');
    err.statusCode = 400;
    throw err;
  }

  if (sessionToken) {
    await InventoryHold.deleteMany({ sessionToken });
  }

  const availableList = await getAvailableRooms(checkIn, checkOut);
  const room = availableList.find((r) => r._id.toString() === roomId);

  if (!room || room.availableUnits < roomsBooked) {
    const err = new Error('Rooms sold out while completing your reservation.');
    err.statusCode = 409;
    throw err;
  }

  const fare = await calculateStayFare({
    room,
    checkInStr: checkIn,
    checkOutStr: checkOut,
    roomsBooked,
    extraBeds,
    reservationType,
  });

  const paid = Number(amountPaid);
  const balanceDue = Math.max(0, fare.totalAmount - paid);
  const paymentStatus = paid >= fare.totalAmount ? 'paid' : paid > 0 ? 'partial' : 'pending';

  const booking = await Booking.create({
    bookingCode: generateBookingCode(),
    reservationType,
    room: room._id,
    roomsBooked,
    extraBeds,
    guestName,
    guestPhone,
    guestEmail,
    checkIn: new Date(checkIn),
    checkOut: new Date(checkOut),
    nights: fare.nights,
    adults,
    children,
    mealPreference: mealPreference || { advanceFoodRequest: false, dietType: 'None', notes: '' },
    specialRequests,
    source: 'website',
    totalAmount: fare.totalAmount,
    amountPaid: paid,
    balanceDue,
    paymentStatus,
    razorpayOrderId,
    razorpayPaymentId,
  });

  await notifyBookingConfirmed(booking, room.name);
  return booking;
};

const findBookingByCode = async (code) => {
  const booking = await Booking.findOne({ bookingCode: code.toUpperCase() }).populate('room');
  if (!booking) {
    const err = new Error('Booking not found.');
    err.statusCode = 404;
    throw err;
  }
  return booking;
};

const cancelGuestReservation = async ({ bookingCode, guestPhone }) => {
  const booking = await Booking.findOne({
    bookingCode: bookingCode.toUpperCase(),
    guestPhone: guestPhone.trim(),
  }).populate('room');

  if (!booking) {
    const err = new Error('No matching reservation found for this Booking ID and phone number.');
    err.statusCode = 404;
    throw err;
  }
  if (booking.bookingStatus === 'cancelled') {
    const err = new Error('This reservation is already cancelled.');
    err.statusCode = 400;
    throw err;
  }

  booking.bookingStatus = 'cancelled';
  await booking.save();

  await notifyBookingCancelled(booking, booking.room?.name || 'Deluxe Garden-View AC Room');
  return booking;
};

module.exports = {
  createTemporaryHold,
  finalizeOnlineBooking,
  findBookingByCode,
  cancelGuestReservation,
};