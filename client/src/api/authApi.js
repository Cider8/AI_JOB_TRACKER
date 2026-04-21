import axiosInstance from './axiosInstance';

export async function register(payload) {
  const { data } = await axiosInstance.post('/auth/register', payload);
  return data;
}

export async function login(payload) {
  const { data } = await axiosInstance.post('/auth/login', payload);
  return data;
}
