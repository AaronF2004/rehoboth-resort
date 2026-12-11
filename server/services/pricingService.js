const SeasonalRate = require('../models/SeasonalRate');

const calculateStayFare = async ({
  room,
  checkInStr,
  checkOutStr,
  roomsBooked = 1,
  extraBeds = 0,
  reservationType = 'individual',
}) => {
  const checkIn = new Date(checkInStr);
  const checkOut = new Date(checkOutStr);
  const nights = Math.max(1, Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24)));

  const seasonalRates = await SeasonalRate.find({
    $or: [{ room: room._id }, { room: null }],
    startDate: { $lt: checkOut },
    endDate: { $gt: checkIn },
  });

  let roomSubtotal = 0;
  for (let i = 0; i < nights; i++) {
    const currentDay = new Date(checkIn);
    currentDay.setDate(currentDay.getDate() + i);
    const dayOfWeek = currentDay.getDay();
    const isWeekend = dayOfWeek === 5 || dayOfWeek === 6;

    let nightly = isWeekend ? room.weekendPricePerNight : room.pricePerNight;

    const matchingSeason = seasonalRates.find(
      (s) => currentDay >= new Date(s.startDate) && currentDay < new Date(s.endDate)
    );
    if (matchingSeason) {
      nightly = matchingSeason.fixedNightlyPrice || Math.round(nightly * matchingSeason.multiplier);
    }
    roomSubtotal += nightly * roomsBooked;
  }

  const extraBedTotal = extraBeds * (room.extraBedPrice || 500) * nights;
  const groupDiscount =
    reservationType === 'group' && Number(roomsBooked) >= 2 ? Math.round(roomSubtotal * 0.08) : 0;
  const totalAmount = roomSubtotal + extraBedTotal - groupDiscount;

  return {
    nights,
    roomSubtotal,
    extraBedTotal,
    groupDiscount,
    totalAmount,
  };
};

module.exports = { calculateStayFare };