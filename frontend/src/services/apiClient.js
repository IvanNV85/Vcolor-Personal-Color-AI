import { getAuthToken, clearAuthToken } from '../utils/storage';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/+$/, '');

let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export class ApiError extends Error {
  constructor(message, { status = 0, code = 'NETWORK_ERROR' } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest(path, options = {}) {
  const { method = 'GET', body, headers = {}, skipAuth = false } = options;
  const requestHeaders = { ...headers };

  if (body !== undefined && !(body instanceof FormData)) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  const token = skipAuth ? null : getAuthToken();
  if (token) {
    requestHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: requestHeaders,
      body: body !== undefined && !(body instanceof FormData) ? JSON.stringify(body) : body,
    });
  } catch {
    throw new ApiError('Không thể kết nối tới máy chủ. Vui lòng kiểm tra backend đang chạy.', {
      status: 0,
      code: 'NETWORK_ERROR',
    });
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    if (response.status === 401 && token && typeof unauthorizedHandler === 'function') {
      clearAuthToken();
      unauthorizedHandler();
    }
    throw new ApiError(
      data?.message || `Yêu cầu thất bại (HTTP ${response.status}).`,
      {
        status: response.status,
        code: data?.code || 'HTTP_ERROR',
      }
    );
  }

  return data;
}
