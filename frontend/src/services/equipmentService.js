import api from './api';

/**
 * Retrieves all equipment items from the backend.
 */
export const getEquipment = async () => {
  const response = await api.get('/equipment');
  return response.data;
};

/**
 * Creates a new equipment item in the backend.
 */
export const createEquipment = async (payload) => {
  const response = await api.post('/equipment', payload);
  return response.data;
};

/**
 * Updates an existing equipment item by ID.
 */
export const updateEquipment = async (id, payload) => {
  const response = await api.put(`/equipment/${id}`, payload);
  return response.data;
};

/**
 * Deletes an equipment item by ID.
 */
export const deleteEquipment = async (id) => {
  const response = await api.delete(`/equipment/${id}`);
  return response.data;
};

export default {
  getEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
};

