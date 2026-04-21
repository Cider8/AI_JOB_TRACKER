import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

let accessTokenGetter = () => null;
let onUnauthorized = () => {};

export function setAuthAccessors(getToken, on401) {
  accessTokenGetter = getToken;
  onUnauthorized = on401;
}

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.request.use((config) => {
  const token = accessTokenGetter();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err.response?.status;
    const reqUrl = err.config?.url || '';
    const isAuthAttempt =
      reqUrl.includes('/auth/login') || reqUrl.includes('/auth/register');
    // Wrong password / invalid credentials return 401 — must not trigger global logout redirect.
    if (status === 401 && !isAuthAttempt) {
      onUnauthorized();
    }
    return Promise.reject(err);
  }
);

export default axiosInstance;
