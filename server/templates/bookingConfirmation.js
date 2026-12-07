const buildConfirmationHtml = (booking, roomName) => {
  const checkInStr = new Date(booking.checkIn).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  const checkOutStr = new Date(booking.checkOut).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

  return `
  <div style="font-family: Georgia, serif; max-width: 620px; margin: auto; border: 1px solid #e2ddd3; background: #FAF8F4; color: #1F2421;">
    <div style="background: #1B3B2B; color: #FAF8F4; padding: 28px; text-align: center;">
      <p style="margin: 0; letter-spacing: 3px; font-size: 11px; color: #D99B43;">MALVAN • SINDHUDURG</p>
      <h1 style="margin: 8px 0 0; font-weight: normal; font-size: 26px;">Rehoboth Resort</h1>
    </div>
    <div style="padding: 28px;">
      <p style="font-size: 16px;">Namaste <strong>${booking.guestName}</strong>,</p>
      <p style="line-height: 1.6; color: #4A524D;">Your ${booking.reservationType === 'group' ? 'Group' : 'Individual'} stay at Rehoboth Resort is confirmed. We look forward to hosting you in Malvan.</p>
      <div style="background: #FFFFFF; border-left: 4px solid #C67D3B; padding: 18px; margin: 20px 0;">
        <p style="margin: 4px 0;"><strong>Booking ID:</strong> ${booking.bookingCode}</p>
        <p style="margin: 4px 0;"><strong>Accommodation:</strong> ${roomName} (${booking.roomsBooked} Room${booking.roomsBooked > 1 ? 's' : ''})</p>
        <p style="margin: 4px 0;"><strong>Check-In:</strong> ${checkInStr} (From 11:00 AM)</p>
        <p style="margin: 4px 0;"><strong>Check-Out:</strong> ${checkOutStr} (By 10:00 AM)</p>
        <p style="margin: 4px 0;"><strong>Guests:</strong> ${booking.adults} Adults, ${booking.children} Children</p>
        <p style="margin: 4px 0;"><strong>Homemade Malvani Meals:</strong> ${booking.mealPreference.advanceFoodRequest ? `${booking.mealPreference.dietType} (${booking.mealPreference.notes || 'Requested'})` : 'Not requested yet'}</p>
        <p style="margin: 4px 0;"><strong>Total Tariff:</strong> ₹${booking.totalAmount} | <strong>Paid:</strong> ₹${booking.amountPaid} | <strong>Balance at Resort:</strong> ₹${booking.balanceDue}</p>
      </div>
      <p style="font-size: 13px; color: #4A524D; line-height: 1.6;">
        <strong>Address:</strong> Main Road, Near Santacruz Chapel & Redkar Hospital, Malvan, Maharashtra 416606<br/>
        <strong>Direct Desk & Kitchen Pre-Order:</strong> +91 89831 46118
      </p>
    </div>
  </div>`;
};

module.exports = { buildConfirmationHtml };