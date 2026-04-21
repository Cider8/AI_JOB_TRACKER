import { useCallback, useEffect, useState } from 'react';
import * as jobsApi from '../api/jobsApi';

export function useJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await jobsApi.getJobs();
      setJobs(data);
    } catch (e) {
      setError(e.response?.data?.message || e.message || 'Failed to load jobs');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  /* eslint-disable react-hooks/set-state-in-effect -- load jobs on mount */
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const addJob = useCallback(async (payload) => {
    const created = await jobsApi.createJob(payload);
    setJobs((prev) => [created, ...prev]);
    return created;
  }, []);

  const patchJob = useCallback(async (id, payload) => {
    const updated = await jobsApi.updateJob(id, payload);
    setJobs((prev) => prev.map((j) => (j._id === id ? updated : j)));
    return updated;
  }, []);

  const removeJob = useCallback(async (id) => {
    await jobsApi.deleteJob(id);
    setJobs((prev) => prev.filter((j) => j._id !== id));
  }, []);

  const addNote = useCallback(async (id, payload) => {
    const updated = await jobsApi.addJobNote(id, payload);
    setJobs((prev) => prev.map((j) => (j._id === id ? updated : j)));
    return updated;
  }, []);

  const replaceJob = useCallback((updated) => {
    setJobs((prev) => prev.map((j) => (j._id === updated._id ? updated : j)));
  }, []);

  return {
    jobs,
    loading,
    error,
    refetch: fetchJobs,
    addJob,
    patchJob,
    removeJob,
    addNote,
    replaceJob,
  };
}
