import apiClient from './apiClient';

export const holdRoomInventory = async (payload) => {
  const { data } = await apiClient.post('/bookings/hold', payload);
  return data;
};

export const submitOnlineBooking = async (payload) => {
  const { data } = await apiClient.post('/bookings', payload);
  return data.booking;
};

export const getBookingVoucher = async (code) => {
  const { data } = await apiClient.get(`/bookings/${code}`);
  return data.booking;
};

export const cancelReservation = async (payload) => {
  const { data } = await apiClient.post('/bookings/cancel', payload);
  return data.booking;
};