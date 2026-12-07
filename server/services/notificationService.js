const { sendBrevoEmail } = require('../utils/brevoClient');
const { buildConfirmationHtml } = require('../templates/bookingConfirmation');
const { buildCancellationHtml } = require('../templates/bookingCancellation');

const notifyBookingConfirmed = async (booking, roomName) => {
  if (!booking.guestEmail) return;
  await sendBrevoEmail({
    toEmail: booking.guestEmail,
    toName: booking.guestName,
    subject: `Booking Confirmed (${booking.bookingCode}) — Rehoboth Resort, Malvan`,
    htmlContent: buildConfirmationHtml(booking, roomName),
  });
};

const notifyBookingCancelled = async (booking, roomName) => {
  if (!booking.guestEmail) return;
  await sendBrevoEmail({
    toEmail: booking.guestEmail,
    toName: booking.guestName,
    subject: `Booking Cancelled (${booking.bookingCode}) — Rehoboth Resort, Malvan`,
    htmlContent: buildCancellationHtml(booking, roomName),
  });
};

module.exports = { notifyBookingConfirmed, notifyBookingCancelled };