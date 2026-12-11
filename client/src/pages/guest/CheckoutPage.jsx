import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../context/BookingContext';
import { holdRoomInventory, submitOnlineBooking } from '../../services/bookingService';
import { useRazorpay } from '../../hooks/useRazorpay';
import { getSessionToken, isValidIndianPhone } from '../../utils/formatters';
import MealPreOrderForm from '../../components/booking/MealPreOrderForm';
import FareBreakdownCard from '../../components/booking/FareBreakdownCard';

const API_BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { bookingDraft, updateDraft } = useBooking();
  const { initiatePayment } = useRazorpay();

  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [payFull, setPayFull] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const completedRef = useRef(false);
  const room = bookingDraft.selectedRoom;

  useEffect(() => {
    if (!room) {
      navigate('/stay');
      return;
    }

    const sessionToken = getSessionToken();
    let isMounted = true;
    let canReleaseOnUnmount = false;

    // Wait 300ms so React StrictMode's instant mount->unmount->remount doesn't race the hold request
    const holdTimer = setTimeout(() => {
      if (!isMounted) return;
      canReleaseOnUnmount = true;
      setError('');

      holdRoomInventory({
        roomId: room._id,
        roomsBooked: bookingDraft.roomsBooked,
        checkIn: bookingDraft.checkIn,
        checkOut: bookingDraft.checkOut,
        sessionToken,
      }).catch((err) => {
        if (isMounted) {
          setError(err.response?.data?.message || 'Unable to hold rooms.');
        }
      });
    }, 300);

    const releaseOnExit = () => {
      if (completedRef.current || !canReleaseOnUnmount) return;
      fetch(`${API_BASE}/bookings/release-hold`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionToken }),
        keepalive: true,
      }).catch(() => {});
    };

    window.addEventListener('pagehide', releaseOnExit);

    return () => {
      isMounted = false;
      clearTimeout(holdTimer);
      window.removeEventListener('pagehide', releaseOnExit);
      releaseOnExit();
    };
  }, [room]);

  if (!room) return null;

  const totalAmount = room.fare?.totalAmount || room.pricePerNight;
  const amountToPay = payFull ? totalAmount : Math.round(totalAmount * 0.4);

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!isValidIndianPhone(guestPhone)) {
      return setError('Please enter a valid 10-digit Indian mobile number.');
    }
    setSubmitting(true);
    setError('');

    await initiatePayment({
      amount: amountToPay,
      guestName,
      guestEmail,
      guestPhone,
      onSuccess: async ({ razorpayOrderId, razorpayPaymentId }) => {
        try {
          const booking = await submitOnlineBooking({
            roomId: room._id,
            roomsBooked: bookingDraft.roomsBooked,
            extraBeds: bookingDraft.extraBeds,
            reservationType: bookingDraft.reservationType,
            guestName,
            guestPhone,
            guestEmail,
            checkIn: bookingDraft.checkIn,
            checkOut: bookingDraft.checkOut,
            adults: bookingDraft.adults,
            children: bookingDraft.children,
            mealPreference: bookingDraft.mealPreference,
            specialRequests: bookingDraft.specialRequests,
            amountPaid: amountToPay,
            razorpayOrderId,
            razorpayPaymentId,
            sessionToken: getSessionToken(),
          });
          completedRef.current = true;
          navigate(`/voucher/${booking.bookingCode}`);
        } catch (err) {
          setError(err.response?.data?.message || 'Booking confirmation failed.');
          setSubmitting(false);
        }
      },
      onError: (msg) => {
        setError(msg);
        setSubmitting(false);
      },
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
      <form onSubmit={handleCheckout} className="lg:col-span-7 space-y-6">
        <h1 className="font-serif-editorial text-4xl text-[#1B3B2B]">Complete Your Reservation</h1>
        {error && <p className="bg-red-50 border border-red-200 text-red-700 p-3 text-sm">{error}</p>}

        <div className="bg-white border border-[#E6DFD3] p-6 space-y-4">
          <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Primary Guest Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#525B56] mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full border border-[#D5CEC2] px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-[#525B56] mb-1">WhatsApp / Mobile (+91) *</label>
              <input
                type="tel"
                required
                placeholder="9876543210"
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                className="w-full border border-[#D5CEC2] px-3 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#525B56] mb-1">Email (For Instant Voucher)</label>
            <input
              type="email"
              value={guestEmail}
              onChange={(e) => setGuestEmail(e.target.value)}
              className="w-full border border-[#D5CEC2] px-3 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#525B56] mb-1">Special Requests (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Ground floor room, local cab pickup from Malvan Depot"
              value={bookingDraft.specialRequests}
              onChange={(e) => updateDraft({ specialRequests: e.target.value })}
              className="w-full border border-[#D5CEC2] px-3 py-2.5 text-sm"
            />
          </div>
        </div>

        <MealPreOrderForm />

        <div className="bg-white border border-[#E6DFD3] p-6 space-y-3">
          <h3 className="font-serif-editorial text-2xl text-[#1B3B2B]">Payment Option</h3>
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input type="radio" checked={!payFull} onChange={() => setPayFull(false)} />
            <span>Pay 40% Advance Online & Balance at Check-In</span>
          </label>
          <label className="flex items-center gap-3 text-sm cursor-pointer">
            <input type="radio" checked={payFull} onChange={() => setPayFull(true)} />
            <span>Pay 100% Full Tariff Now</span>
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#1B3B2B] py-4 text-xs uppercase tracking-[0.22em] font-semibold text-[#FAF8F4] hover:bg-[#C67D3B] transition"
        >
          {submitting ? 'Processing Reservation...' : 'Confirm & Pay Securely'}
        </button>
      </form>

      <div className="lg:col-span-5">
        <FareBreakdownCard draft={bookingDraft} room={room} payFull={payFull} />
      </div>
    </div>
  );
}