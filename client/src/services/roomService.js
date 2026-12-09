import apiClient from './apiClient';

export const fetchAllRooms = async () => {
  const { data } = await apiClient.get('/rooms');
  return data.rooms;
};

export const fetchAvailableRooms = async (params) => {
  const { data } = await apiClient.get('/rooms/available', { params });
  return data.rooms;
};

export const updateRoomDetails = async (roomId, formData) => {
  const { data } = await apiClient.put(`/rooms/${roomId}`, formData, {
    timeout: 60000,
  });
  return data.room;
};