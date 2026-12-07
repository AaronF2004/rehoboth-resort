import apiClient from './apiClient';

export const createPaymentOrder = async (amount) => {
  const { data } = await apiClient.post('/payments/create-order', { amount });
  return data;
};

export const verifyRazorpaySignature = async (payload) => {
  const { data } = await apiClient.post('/payments/verify', payload);
  return data;
};