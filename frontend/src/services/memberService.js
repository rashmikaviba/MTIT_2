import api from './api';

/**
 * Retrieves all members from the backend.
 */
export const getMembers = async () => {
  const response = await api.get('/members');
  return response.data;
};

/**
 * Creates a new member in the backend.
 */
export const createMember = async (payload) => {
  const response = await api.post('/members', payload);
  return response.data;
};

/**
 * Updates an existing member by ID.
 */
export const updateMember = async (id, payload) => {
  const response = await api.put(`/members/${id}`, payload);
  return response.data;
};

/**
 * Deletes a member by ID.
 */
export const deleteMember = async (id) => {
  const response = await api.delete(`/members/${id}`);
  return response.data;
};

export default {
  getMembers,
  createMember,
  updateMember,
  deleteMember,
};

