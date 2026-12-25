import { apiRequest } from './client';

export function registerApi(data) {
  return apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function loginApi(data) {
  return apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function fetchMeApi() {
  return apiRequest('/auth/me');
}
