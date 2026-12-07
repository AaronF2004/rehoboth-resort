import apiClient from './apiClient';

export const loginAdminUser = async (credentials) => {
  const { data } = await apiClient.post('/auth/login', credentials);
  return data;
};

export const fetchAdminOverview = async () => {
  const { data } = await apiClient.get('/admin/overview');
  return data;
};

export const createWalkInReservation = async (payload) => {
  const { data } = await apiClient.post('/admin/walk-in', payload);
  return data.booking;
};

export const updateReservationStatus = async (id, payload) => {
  const { data } = await apiClient.patch(`/admin/bookings/${id}`, payload);
  return data.booking;
};

export const createDateBlock = async (payload) => {
  const { data } = await apiClient.post('/admin/block-dates', payload);
  return data.block;
};

export const deleteDateBlock = async (id) => {
  await apiClient.delete(`/admin/block-dates/${id}`);
};

export const createSeasonalRate = async (payload) => {
  const { data } = await apiClient.post('/admin/seasonal-rates', payload);
  return data.rate;
};