import { apiRequest } from './client';

export function fetchNoticesApi(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.category) query.set('category', params.category);
  if (params.status) query.set('status', params.status);
  if (params.sort) query.set('sort', params.sort);

  const qs = query.toString();
  return apiRequest(`/notices${qs ? `?${qs}` : ''}`);
}

export function fetchNoticeByIdApi(id) {
  return apiRequest(`/notices/${id}`);
}

export function createNoticeApi(data) {
  return apiRequest('/notices', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export function updateNoticeApi(id, data) {
  return apiRequest(`/notices/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export function deleteNoticeApi(id) {
  return apiRequest(`/notices/${id}`, {
    method: 'DELETE',
  });
}
