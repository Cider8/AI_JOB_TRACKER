import axiosInstance from './axiosInstance';

export async function getJobs() {
  const { data } = await axiosInstance.get('/jobs');
  return data;
}

export async function getJob(id) {
  const { data } = await axiosInstance.get(`/jobs/${id}`);
  return data;
}

export async function createJob(payload) {
  const { data } = await axiosInstance.post('/jobs', payload);
  return data;
}

export async function updateJob(id, payload) {
  const { data } = await axiosInstance.patch(`/jobs/${id}`, payload);
  return data;
}

export async function deleteJob(id) {
  const { data } = await axiosInstance.delete(`/jobs/${id}`);
  return data;
}

export async function addJobNote(id, payload) {
  const { data } = await axiosInstance.post(`/jobs/${id}/notes`, payload);
  return data;
}

export async function analyseJob(id, jobDescription) {
  const body = jobDescription != null ? { jobDescription } : {};
  const { data } = await axiosInstance.post(`/jobs/${id}/analyse`, body);
  return data;
}
