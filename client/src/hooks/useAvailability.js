import { useState, useEffect } from 'react';
import { fetchAvailableRooms } from '../services/roomService';
import { calculateNights } from '../utils/dateHelpers';

export const useAvailability = (bookingDraft) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const nights = calculateNights(bookingDraft.checkIn, bookingDraft.checkOut);
    if (nights <= 0) {
      setError('Check-out date must be after Check-in date.');
      return;
    }

    setLoading(true);
    setError('');
    fetchAvailableRooms({
      checkIn: bookingDraft.checkIn,
      checkOut: bookingDraft.checkOut,
      roomsBooked: bookingDraft.roomsBooked,
      extraBeds: bookingDraft.extraBeds,
      reservationType: bookingDraft.reservationType,
    })
      .then((data) => setRooms(data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load availability'))
      .finally(() => setLoading(false));
  }, [
    bookingDraft.checkIn,
    bookingDraft.checkOut,
    bookingDraft.roomsBooked,
    bookingDraft.extraBeds,
    bookingDraft.reservationType,
  ]);

  return { rooms, loading, error };
};