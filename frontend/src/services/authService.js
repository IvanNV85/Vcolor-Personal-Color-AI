import { apiRequest } from './apiClient';

export function loginApi({ email, password }) {
  return apiRequest('/api/v1/auth/login', {
    method: 'POST',
    body: { email, password },
    skipAuth: true,
  });
}

export function registerApi({ fullName, email, password }) {
  return apiRequest('/api/v1/auth/register', {
    method: 'POST',
    body: { fullName, email, password },
    skipAuth: true,
  });
}

export function getCurrentUserApi() {
  return apiRequest('/api/v1/users/me', {
    method: 'GET',
  });
}
