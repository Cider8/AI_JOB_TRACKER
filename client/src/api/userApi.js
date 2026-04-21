import axiosInstance from './axiosInstance';

export async function getProfile() {
  const { data } = await axiosInstance.get('/user/profile');
  return data;
}

export async function updateSkills(skills) {
  const { data } = await axiosInstance.patch('/user/skills', { skills });
  return data;
}
