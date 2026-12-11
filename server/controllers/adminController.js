const Booking = require('../models/Booking');
const Room = require('../models/Room');
const BlockedDate = require('../models/BlockedDate');
const SeasonalRate = require('../models/SeasonalRate');
const AuditLog = require('../models/AuditLog');
const { generateBookingCode } = require('../utils/bookingCodeGenerator');
const { calculateStayFare } = require('../services/pricingService');
const { getAvailableRooms } = require('../services/availabilityService');
const { notifyBookingConfirmed, notifyBookingCancelled } = require('../services/notificationService');

exports.getDashboardOverview = async (req, res, next) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const [todayCheckIns, inHouseBookings, allBookings, blockedDates] = await Promise.all([
      Booking.find({
        bookingStatus: { $in: ['confirmed', 'checked-in'] },
        checkIn: { $gte: todayStart, $lte: todayEnd },
      }).populate('room'),
      Booking.find({
        bookingStatus: { $in: ['confirmed', 'checked-in'] },
        checkIn: { $lte: todayEnd },
        checkOut: { $gt: todayStart },
      }).populate('room'),
      Booking.find().populate('room').sort({ createdAt: -1 }).limit(100),
      BlockedDate.find().populate('room').sort({ startDate: 1 }),
    ]);

    const activeBlocksToday = blockedDates.filter((block) => {
      const start = new Date(block.startDate);
      start.setHours(0, 0, 0, 0);
      const end = new Date(block.endDate);
      end.setHours(23, 59, 59, 999);
      return start <= todayEnd && end > todayStart;
    });

    const bookedRoomsToday = inHouseBookings.reduce((sum, b) => sum + b.roomsBooked, 0);
    const blockedRoomsToday = activeBlocksToday.reduce(
      (sum, block) => sum + (Number(block.unitsBlocked) || 4),
      0
    );
    const inHouseRoomsCount = Math.min(4, bookedRoomsToday + blockedRoomsToday);

    const totalRevenue = allBookings
      .filter((b) => b.bookingStatus !== 'cancelled')
      .reduce((sum, b) => sum + b.amountPaid, 0);

    const pendingBalances = allBookings
      .filter((b) => b.bookingStatus !== 'cancelled')
      .reduce((sum, b) => sum + b.balanceDue, 0);

    const kitchenPrepList = inHouseBookings.filter((b) => b.mealPreference?.advanceFoodRequest);

    res.json({
      success: true,
      stats: {
        todayArrivalsCount: todayCheckIns.length,
        inHouseRoomsCount,
        blockedRoomsToday,
        totalRevenue,
        pendingBalances,
      },
      todayCheckIns,
      kitchenPrepList,
      bookings: allBookings,
      blockedDates,
      activeBlocksToday,
    });
  } catch (err) {
    next(err);
  }
};

exports.createWalkInBooking = async (req, res, next) => {
  try {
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
      amountPaid = 0,
      customTotalAmount,
    } = req.body;

    const availableList = await getAvailableRooms(checkIn, checkOut);
    const room = availableList.find((r) => r._id.toString() === roomId);
    if (!room) return res.status(404).json({ success: false, message: 'Room type not found' });

    if (room.availableUnits < Number(roomsBooked)) {
      return res.status(409).json({
        success: false,
        message: `Only ${room.availableUnits} room(s) available across Rehoboth Resort for these dates.`,
      });
    }

    const fare = await calculateStayFare({
      room,
      checkInStr: checkIn,
      checkOutStr: checkOut,
      roomsBooked,
      extraBeds,
      reservationType,
    });

    const totalAmount = customTotalAmount ? Number(customTotalAmount) : fare.totalAmount;
    const paid = Number(amountPaid);
    const balanceDue = Math.max(0, totalAmount - paid);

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
      source: 'phone_walkin',
      totalAmount,
      amountPaid: paid,
      balanceDue,
      paymentStatus: paid >= totalAmount ? 'paid' : paid > 0 ? 'partial' : 'pending',
    });

    await AuditLog.create({
      actor: req.user._id,
      action: 'WALK_IN_BOOKING_CREATED',
      targetCode: booking.bookingCode,
      details: `Phone/Walk-in booking for ${guestName} (${roomsBooked} rooms)`,
    });

    if (guestEmail) {
      await notifyBookingConfirmed(booking, room.name);
    }

    res.status(201).json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

exports.updateBookingStatus = async (req, res, next) => {
  try {
    const { bookingStatus, collectFullBalance } = req.body;
    const booking = await Booking.findById(req.params.id).populate('room');
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found' });

    if (bookingStatus) {
      booking.bookingStatus = bookingStatus;
    }
    if (collectFullBalance) {
      booking.amountPaid = booking.totalAmount;
      booking.balanceDue = 0;
      booking.paymentStatus = 'paid';
    }
    await booking.save();

    if (bookingStatus === 'cancelled') {
      await notifyBookingCancelled(booking, booking.room?.name || 'Deluxe AC Room');
    }

    await AuditLog.create({
      actor: req.user._id,
      action: 'BOOKING_UPDATED',
      targetCode: booking.bookingCode,
      details: `Status: ${booking.bookingStatus}, Payment: ${booking.paymentStatus}`,
    });

    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

exports.blockDates = async (req, res, next) => {
  try {
    const { roomId, startDate, endDate, unitsBlocked, reason } = req.body;
    const block = await BlockedDate.create({
      room: roomId || null,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      unitsBlocked: Number(unitsBlocked) || 4,
      reason: reason || 'Offline Group Buyout / Maintenance',
      createdBy: req.user._id,
    });
    res.status(201).json({ success: true, block });
  } catch (err) {
    next(err);
  }
};

exports.removeBlock = async (req, res, next) => {
  try {
    await BlockedDate.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};

exports.addSeasonalRate = async (req, res, next) => {
  try {
    const rate = await SeasonalRate.create(req.body);
    res.status(201).json({ success: true, rate });
  } catch (err) {
    next(err);
  }
};