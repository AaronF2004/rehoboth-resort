import { createContext, useContext, useState } from 'react';
import { getTodayInputDate, getTomorrowInputDate } from '../utils/dateHelpers';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookingDraft, setBookingDraft] = useState({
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