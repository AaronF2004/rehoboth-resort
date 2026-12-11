import { createContext, useContext, useState, useEffect } from 'react';
import { getTodayInputDate, getTomorrowInputDate } from '../utils/dateHelpers';

const BookingContext = createContext();
const STORAGE_KEY = 'rehoboth_booking_draft';

const getDefaultDraft = () => ({
  reservationType: 'individual',
  checkIn: getTodayInputDate(),
  checkOut: getTomorrowInputDate(),
  roomsBooked: 1,
  extraBeds: 0,
  adults: 2,
  children: 0,
  selectedRoom: null,
  mealPreference: {
    advanceFoodRequest: false,
    dietType: 'None',
    notes: '',
  },
  specialRequests: '',
});

export const BookingProvider = ({ children }) => {
  const [bookingDraft, setBookingDraft] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...getDefaultDraft(), ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultDraft();
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(bookingDraft));
    } catch {
      // ignore storage errors
    }
  }, [bookingDraft]);

  const updateDraft = (updates) => {
    setBookingDraft((prev) => ({ ...prev, ...updates }));
  };

  return (
    <BookingContext.Provider value={{ bookingDraft, updateDraft }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => useContext(BookingContext);