import api from './api';

/**
 * Sends a login request to the backend using email as the username field.
 */
export const login = async ({ email, password }) => {
  const response = await api.post('/auth/login', {
    username: email,
    password,
  });
  return response.data;
};

export default {
  login,
};

