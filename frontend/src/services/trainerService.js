import api from './api';

/**
 * Retrieves all trainers from the backend.
 */
export const getTrainers = async () => {
  const response = await api.get('/trainers');
  return response.data;
};

export default {
  getTrainers,
};

