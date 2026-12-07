const buildCancellationHtml = (booking, roomName) => {
  const checkInStr = new Date(booking.checkIn).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const checkOutStr = new Date(booking.checkOut).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return `
  <div style="font-family: Georgia, serif; max-width: 620px; margin: auto; border: 1px solid #e2ddd3; background: #FAF8F4; color: #1F2421;">
    <div style="background: #1B3B2B; color: #FAF8F4; padding: 24px; text-align: center;">
      <h2 style="margin: 0; font-weight: normal;">Rehoboth Resort — Reservation Cancelled</h2>
    </div>
    <div style="padding: 28px;">
      <p>Dear <strong>${booking.guestName}</strong>,</p>
      <p>Your reservation <strong>${booking.bookingCode}</strong> for <strong>${roomName}</strong> has been cancelled as requested.</p>
      <div style="background: #FFF5F5; border-left: 4px solid #C53030; padding: 16px; margin: 18px 0;">
        <p style="margin: 4px 0; color: #C53030; font-weight: bold;">Cancelled Dates: ${checkInStr} to ${checkOutStr}</p>
        <p style="margin: 4px 0; color: #4A524D;">Rooms Released: ${booking.roomsBooked}</p>
      </div>
      <p style="font-size: 13px; color: #4A524D;">For any refund assistance or rebooking, contact our Malvan desk directly at +91 89831 46118.</p>
    </div>
  </div>`;
};

module.exports = { buildCancellationHtml };